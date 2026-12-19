export const defaultCatalogCategories = [
  { id: "ssc", name: "SSC", description: "Staff Selection Commission exams", active: true },
  { id: "banking", name: "Banking", description: "Banking sector recruitment exams", active: true },
  { id: "railway", name: "Railway", description: "Railway Recruitment Board exams", active: true },
  { id: "defence", name: "Defence", description: "Armed forces entrance exams", active: true },
  { id: "teaching", name: "Teaching", description: "Teacher eligibility and recruitment exams", active: true },
  { id: "upsc-psc", name: "UPSC and State PSC", description: "Civil services and state commission exams", active: true },
  { id: "management", name: "Management", description: "MBA and management entrance exams", active: true },
  { id: "school-entrance-exams", name: "School & Entrance Exams", description: "School board and undergraduate entrance exam preparation", active: true },
];

export const defaultCatalogExams = [
  { id: "ssc-cgl", categoryId: "ssc", name: "SSC CGL", description: "Combined Graduate Level", active: true },
  { id: "ssc-chsl", categoryId: "ssc", name: "SSC CHSL", description: "Combined Higher Secondary Level", active: true },
  { id: "ssc-mts", categoryId: "ssc", name: "SSC MTS", description: "Multi Tasking Staff", active: true },
  { id: "ssc-gd", categoryId: "ssc", name: "SSC GD", description: "General Duty Constable", active: true },
  { id: "ssc-cpo", categoryId: "ssc", name: "SSC CPO", description: "Central Police Organization", active: true },
  { id: "ssc-steno", categoryId: "ssc", name: "SSC Stenographer", description: "", active: true },
  { id: "bank-ibps-po", categoryId: "banking", name: "IBPS PO", description: "", active: true },
  { id: "bank-ibps-clerk", categoryId: "banking", name: "IBPS Clerk", description: "", active: true },
  { id: "bank-sbi-po", categoryId: "banking", name: "SBI PO", description: "", active: true },
  { id: "bank-sbi-clerk", categoryId: "banking", name: "SBI Clerk", description: "", active: true },
  { id: "bank-ibps-rrb-po", categoryId: "banking", name: "IBPS RRB PO", description: "", active: true },
  { id: "bank-ibps-rrb-clerk", categoryId: "banking", name: "IBPS RRB Clerk", description: "", active: true },
  { id: "rly-ntpc", categoryId: "railway", name: "RRB NTPC", description: "", active: true },
  { id: "rly-group-d", categoryId: "railway", name: "RRB Group D", description: "", active: true },
  { id: "rly-alp", categoryId: "railway", name: "RRB ALP", description: "", active: true },
  { id: "rly-tech", categoryId: "railway", name: "RRB Technician", description: "", active: true },
  { id: "rly-rpf-const", categoryId: "railway", name: "RPF Constable", description: "", active: true },
  { id: "rly-rpf-si", categoryId: "railway", name: "RPF SI", description: "", active: true },
  { id: "def-nda", categoryId: "defence", name: "NDA", description: "", active: true },
  { id: "def-cds", categoryId: "defence", name: "CDS", description: "", active: true },
  { id: "def-afcat", categoryId: "defence", name: "AFCAT", description: "", active: true },
  { id: "def-agniveer", categoryId: "defence", name: "Agniveer", description: "", active: true },
  { id: "teach-ctet", categoryId: "teaching", name: "CTET", description: "", active: true },
  { id: "teach-uptet", categoryId: "teaching", name: "UPTET", description: "", active: true },
  { id: "teach-stet", categoryId: "teaching", name: "State TET", description: "", active: true },
  { id: "teach-kvs", categoryId: "teaching", name: "KVS", description: "", active: true },
  { id: "teach-nvs", categoryId: "teaching", name: "NVS", description: "", active: true },
  { id: "upsc-cive", categoryId: "upsc-psc", name: "UPSC Civil Services", description: "", active: true },
  { id: "upsc-capf", categoryId: "upsc-psc", name: "UPSC CAPF", description: "", active: true },
  { id: "psc-uppsc", categoryId: "upsc-psc", name: "UPPSC", description: "", active: true },
  { id: "psc-bpsc", categoryId: "upsc-psc", name: "BPSC", description: "", active: true },
  { id: "psc-mppsc", categoryId: "upsc-psc", name: "MPPSC", description: "", active: true },
  { id: "psc-rpsc", categoryId: "upsc-psc", name: "RPSC", description: "", active: true },
  { id: "mba-cat", categoryId: "management", name: "CAT", description: "Common Admission Test", active: true, quizExamId: "cat", moveFromCategoryId: ["management-other-entrance-exams", "mba"] },
  { id: "mba-mat", categoryId: "management", name: "MAT", description: "Management Aptitude Test", active: true, quizExamId: "mat", moveFromCategoryId: ["management-other-entrance-exams", "mba"] },
  { id: "mba-xat", categoryId: "management", name: "XAT", description: "Xavier Aptitude Test", active: true, quizExamId: "xat", moveFromCategoryId: ["management-other-entrance-exams", "mba"] },
  { id: "mba-cmat", categoryId: "management", name: "CMAT", description: "Common Management Admission Test", active: true, quizExamId: "cmat", moveFromCategoryId: ["management-other-entrance-exams", "mba"] },
  { id: "mgmt-clat", categoryId: "management", name: "CLAT", description: "", active: true, moveFromCategoryId: ["management-other-entrance-exams", "mba"] },
  { id: "mgmt-gate", categoryId: "management", name: "GATE", description: "", active: true, moveFromCategoryId: ["management-other-entrance-exams", "mba"] },
  { id: "mgmt-nift", categoryId: "management", name: "NIFT", description: "", active: true, moveFromCategoryId: ["management-other-entrance-exams", "mba"] },
  { id: "mgmt-hotel", categoryId: "management", name: "Hotel Management Entrance Exams", description: "", active: true, moveFromCategoryId: ["management-other-entrance-exams", "mba"] },
  { id: "school-jee", categoryId: "school-entrance-exams", name: "JEE", description: "", active: true },
  { id: "school-neet", categoryId: "school-entrance-exams", name: "NEET", description: "", active: true },
  { id: "school-cuet", categoryId: "school-entrance-exams", name: "CUET", description: "", active: true },
  { id: "school-cbse", categoryId: "school-entrance-exams", name: "CBSE", description: "", active: true },
  { id: "school-state-board-exams", categoryId: "school-entrance-exams", name: "State Board Exams", description: "", active: true },
  { id: "government-ssc", categoryId: "government-exams", name: "SSC", active: false },
  { id: "government-railway", categoryId: "government-exams", name: "Railway", active: false },
  { id: "government-banking", categoryId: "government-exams", name: "Banking", active: false },
  { id: "government-upsc", categoryId: "government-exams", name: "UPSC", active: false },
  { id: "government-state-psc", categoryId: "government-exams", name: "State PSC", active: false },
  { id: "government-police", categoryId: "government-exams", name: "Police", active: false },
  { id: "government-defence", categoryId: "government-exams", name: "Defence", active: false },
  { id: "government-teaching-exams", categoryId: "government-exams", name: "Teaching Exams", active: false },
  { id: "government-judiciary-exams", categoryId: "government-exams", name: "Judiciary Exams", active: false },
];

export async function seedCatalogDefaults(db, collectionName, markerId, defaults, categoryIds = new Map()) {
  const collection = db.collection(collectionName);
  const markerRef = db.collection("platformMetadata").doc(markerId);
  await db.runTransaction(async (transaction) => {
    const marker = await transaction.get(markerRef);
    if (Number(marker.data()?.version ?? 0) >= 2) return;
    const categoryNames = collectionName === "examCategories"
      ? new Set((await transaction.get(collection)).docs.map((document) => String(document.data().name ?? "").trim().toLowerCase()))
      : null;
    const refs = defaults.map((item) => collection.doc(item.id));
    const existing = await transaction.getAll(...refs);
    const now = new Date().toISOString();
    defaults.forEach((item, index) => {
      const ref = refs[index];
      const snapshot = existing[index];
      const { moveFromCategoryId, ...defaultItem } = item;
      const moveFromList = Array.isArray(moveFromCategoryId) ? moveFromCategoryId : (moveFromCategoryId ? [moveFromCategoryId] : []);
      if (!snapshot.exists) {
        const categoryName = String(item.name ?? "").trim().toLowerCase();
        if (categoryNames?.has(categoryName)) return;
        const categoryId = categoryIds.get(item.categoryId) ?? item.categoryId;
        transaction.create(ref, {
          ...defaultItem,
          ...(categoryId ? { categoryId } : {}),
          order: index,
          createdAt: now,
          updatedAt: now,
        });
        categoryNames?.add(categoryName);
      } else if (moveFromList.length > 0 && moveFromList.includes(snapshot.data().categoryId)) {
        transaction.update(ref, {
          categoryId: categoryIds.get(item.categoryId) ?? item.categoryId,
          updatedAt: now,
        });
      }
    });
    transaction.set(markerRef, { version: 2, initializedAt: now }, { merge: true });
  });
}
