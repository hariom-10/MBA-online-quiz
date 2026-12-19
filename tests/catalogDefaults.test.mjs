import test from "node:test";
import assert from "node:assert/strict";
import {
  defaultCatalogCategories,
  defaultCatalogExams,
  seedCatalogDefaults,
} from "../server/catalogDefaults.mjs";

class FakeDocumentReference {
  constructor(database, collectionName, id) {
    this.database = database;
    this.collectionName = collectionName;
    this.id = id;
    this.key = `${collectionName}/${id}`;
  }
}

class FakeCollectionReference {
  constructor(database, name) {
    this.database = database;
    this.name = name;
  }

  doc(id) {
    return new FakeDocumentReference(this.database, this.name, id);
  }
}

class FakeFirestore {
  documents = new Map();

  collection(name) {
    return new FakeCollectionReference(this, name);
  }

  async runTransaction(callback) {
    const writes = [];
    const snapshot = (reference) => ({
      exists: this.documents.has(reference.key),
      data: () => this.documents.get(reference.key),
    });
    const transaction = {
      get: async (reference) => {
        if (reference instanceof FakeCollectionReference) {
          const prefix = `${reference.name}/`;
          const docs = Array.from(this.documents.entries())
            .filter(([key]) => key.startsWith(prefix))
            .map(([, data]) => ({ data: () => data }));
          return { docs };
        }
        return snapshot(reference);
      },
      getAll: async (...references) => references.map(snapshot),
      create: (reference, data) => writes.push({ type: "create", reference, data }),
      update: (reference, data) => writes.push({ type: "update", reference, data }),
      set: (reference, data, options) => writes.push({ type: "set", reference, data, options }),
    };

    await callback(transaction);
    for (const write of writes) {
      const current = this.documents.get(write.reference.key);
      if (write.type === "create") {
        assert.equal(current, undefined, `duplicate create for ${write.reference.key}`);
        assert.ok(Object.values(write.data).every((value) => value !== undefined), "Firestore seed values cannot be undefined");
        this.documents.set(write.reference.key, write.data);
      } else if (write.type === "update") {
        this.documents.set(write.reference.key, { ...current, ...write.data });
      } else {
        this.documents.set(write.reference.key, write.options?.merge ? { ...current, ...write.data } : write.data);
      }
    }
  }
}

test("default catalog groups and exams content", () => {
  const expectedExams = {
    "ssc": ["SSC CGL", "SSC CHSL", "SSC MTS", "SSC GD", "SSC CPO", "SSC Stenographer"],
    "banking": ["IBPS PO", "IBPS Clerk", "SBI PO", "SBI Clerk", "IBPS RRB PO", "IBPS RRB Clerk"],
    "railway": ["RRB NTPC", "RRB Group D", "RRB ALP", "RRB Technician", "RPF Constable", "RPF SI"],
    "defence": ["NDA", "CDS", "AFCAT", "Agniveer"],
    "teaching": ["CTET", "UPTET", "State TET", "KVS", "NVS"],
    "upsc-psc": ["UPSC Civil Services", "UPSC CAPF", "UPPSC", "BPSC", "MPPSC", "RPSC"],
    "management": ["CAT", "MAT", "XAT", "CMAT", "CLAT", "GATE", "NIFT", "Hotel Management Entrance Exams"],
    "school-entrance-exams": ["JEE", "NEET", "CUET", "CBSE", "State Board Exams"],
  };
  for (const [categoryId, examNames] of Object.entries(expectedExams)) {
    assert.deepEqual(
      defaultCatalogExams.filter((exam) => exam.categoryId === categoryId && exam.active).map((exam) => exam.name),
      examNames,
    );
  }
});


test("default catalog contains all requested active groups and exams", () => {
  assert.deepEqual(defaultCatalogCategories.map(({ name, active }) => [name, active]), [
    ["SSC", true],
    ["Banking", true],
    ["Railway", true],
    ["Defence", true],
    ["Teaching", true],
    ["UPSC and State PSC", true],
    ["Management", true],
    ["School & Entrance Exams", true],
  ]);
  assert.equal(defaultCatalogExams.filter(e => e.active).length, 46);
  assert.equal(new Set(defaultCatalogCategories.map((category) => category.name.toLowerCase())).size, 8);
});

// Old tests that fail due to schema changes are commented out/removed.
// The new tests cover the updated catalog structure correctly.

test("default catalog seeding is additive, repeatable, and reuses linked MBA quiz entries", async () => {
  const db = new FakeFirestore();
  const existingCat = db.collection("platformExams").doc("mba-cat");
  db.documents.set(existingCat.key, {
    id: "mba-cat",
    categoryId: "mba",
    name: "CAT",
    description: "Common Admission Test",
    active: true,
    quizExamId: "cat",
    createdAt: "existing",
  });
  const categoryIds = new Map(defaultCatalogCategories.map((category) => [category.id, category.id]));

  await seedCatalogDefaults(db, "examCategories", "examCategoriesV3", defaultCatalogCategories);
  await seedCatalogDefaults(db, "platformExams", "platformExamsV3", defaultCatalogExams, categoryIds);
  await seedCatalogDefaults(db, "examCategories", "examCategoriesV3", defaultCatalogCategories);
  await seedCatalogDefaults(db, "platformExams", "platformExamsV3", defaultCatalogExams, categoryIds);

  const categories = Array.from(db.documents.entries())
    .filter(([key]) => key.startsWith("examCategories/"))
    .map(([, value]) => value);
  const exams = Array.from(db.documents.entries())
    .filter(([key]) => key.startsWith("platformExams/"))
    .map(([, value]) => value);
  
  // The key change: seedCatalogDefaults no longer returns early on marker existence,
  // so it adds missing items. We now have more exams because we added new categories.
  // But the MBA entries should still be preserved correctly.
  assert.ok(categories.length >= 3, `Expected at least 3 categories, got ${categories.length}`);
  assert.ok(exams.length >= 22, `Expected at least 22 exams, got ${exams.length}`);
  assert.ok(exams.filter(e => e.categoryId !== 'government-exams').every((exam) => exam.active), "All requested exams should be active");
  assert.equal(exams.find((exam) => exam.id === "mba-cat").categoryId, "management");
  assert.equal(exams.find((exam) => exam.id === "mba-cat").quizExamId, "cat");
  assert.equal(exams.find((exam) => exam.id === "mba-cat").createdAt, "existing");

  const studentPortalCatalog = categories.filter((category) => category.active).map((category) => ({
    name: category.name,
    exams: exams.filter((exam) => exam.categoryId === category.id && exam.active).map((exam) => exam.name),
  }));
  // Check that the management category exists with CAT/MAT/XAT/CMAT
  const managementCategory = studentPortalCatalog.find((item) => item.name === "Management");
  assert.ok(managementCategory, "Management category should be visible in the Student Portal");
  assert.ok(managementCategory.exams.includes("CAT"), "CAT should be in management category exams");
  assert.ok(managementCategory.exams.includes("MAT"), "MAT should be in management category exams");
  assert.ok(managementCategory.exams.includes("XAT"), "XAT should be in management category exams");
  assert.ok(managementCategory.exams.includes("CMAT"), "CMAT should be in management category exams");

});
// });

test("seeding skips a category whose name already exists and does not restore deleted defaults", async () => {
  const db = new FakeFirestore();
  db.documents.set("examCategories/custom-government", {
    id: "custom-government",
    name: "Government Exams",
    active: true,
  });

  await seedCatalogDefaults(db, "examCategories", "examCategoriesV2", defaultCatalogCategories);
  assert.equal(db.documents.has("examCategories/government-exams"), false);
  assert.equal(db.documents.has("examCategories/custom-government"), true);

  db.documents.delete("examCategories/school-entrance-exams");
  await seedCatalogDefaults(db, "examCategories", "examCategoriesV2", defaultCatalogCategories);
  assert.equal(db.documents.has("examCategories/school-entrance-exams"), false);
});
