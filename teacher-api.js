// One interface, two stores: Firebase when configured, this browser's storage for the demo.
const V = '11.0.2', CDN = `https://www.gstatic.com/firebasejs/${V}/`;

async function firebaseApi(config) {
  const [{ initializeApp }, A, F] = await Promise.all(['app', 'auth', 'firestore'].map(n => import(`${CDN}firebase-${n}.js`)));
  const app = initializeApp(config), auth = A.getAuth(app), db = F.getFirestore(app);
  const at = () => ({ updatedAt: F.serverTimestamp() }), T = u => F.doc(db, 'teachers', u), C = i => F.doc(db, 'classes', i);
  const rows = s => s.docs.map(d => ({ ...d.data(), id: d.id }));
  const user = u => u && { uid: u.uid, email: u.email, verified: u.emailVerified };
  return {
    demo: false,
    onUser: cb => A.onAuthStateChanged(auth, u => cb(user(u))),
    signIn: (e, p) => A.signInWithEmailAndPassword(auth, e, p),
    signUp: async (e, p) => { const r = await A.createUserWithEmailAndPassword(auth, e, p); await A.sendEmailVerification(r.user); },
    google: () => A.signInWithPopup(auth, new A.GoogleAuthProvider()),
    reset: e => A.sendPasswordResetEmail(auth, e),
    resend: () => A.sendEmailVerification(auth.currentUser),
    refresh: async () => { await auth.currentUser.reload(); await auth.currentUser.getIdToken(true); return user(auth.currentUser); },
    signOut: () => A.signOut(auth),
    isAdmin: async u => (await F.getDoc(F.doc(db, 'admins', u))).exists(),
    teacher: async u => { const d = await F.getDoc(T(u)); return d.exists() ? d.data() : null; },
    saveTeacher: (u, d, isNew) => isNew ? F.setDoc(T(u), { ...d, ...at() }) : F.updateDoc(T(u), { ...d, ...at() }),
    myClasses: async u => rows(await F.getDocs(F.query(F.collection(db, 'classes'), F.where('ownerUid', '==', u)))),
    saveClass: async (i, d) => i ? (await F.updateDoc(C(i), { ...d, ...at() }), i) : (await F.addDoc(F.collection(db, 'classes'), { ...d, ...at() })).id,
    deleteClass: i => F.deleteDoc(C(i)),
    teachers: async () => rows(await F.getDocs(F.collection(db, 'teachers'))),
    classes: async () => rows(await F.getDocs(F.collection(db, 'classes'))),
    published: async () => rows(await F.getDocs(F.query(F.collection(db, 'classes'), F.where('status', '==', 'published')))),
    reviewTeacher: (u, d) => F.updateDoc(T(u), { ...d, ...at() }),
    reviewClass: (i, d) => F.updateDoc(C(i), { ...d, ...at() })
  };
}

function demoApi() {
  const KEY = 'sanaa-teacher-demo';
  let mem = { user: null, teachers: {}, classes: {} }, cb = () => {};
  try { mem = JSON.parse(localStorage.getItem(KEY)) || mem; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };
  const list = o => Object.entries(o).map(([id, d]) => ({ ...d, id }));
  const go = u => { mem.user = u; save(); cb(u); };
  return {
    demo: true,
    onUser: f => { cb = f; f(mem.user); },
    enter: role => go({ uid: role, email: `${role}@example.com`, verified: true }),
    clear: () => { mem = { user: null, teachers: {}, classes: {} }; save(); cb(null); },
    signOut: async () => go(null),
    isAdmin: async u => u === 'reviewer',
    teacher: async u => mem.teachers[u] || null,
    saveTeacher: async (u, d) => { mem.teachers[u] = { ...mem.teachers[u], ...d }; save(); },
    myClasses: async u => list(mem.classes).filter(c => c.ownerUid === u),
    saveClass: async (i, d) => { i ||= 'c' + Date.now().toString(36); mem.classes[i] = { ...mem.classes[i], ...d }; save(); return i; },
    deleteClass: async i => { delete mem.classes[i]; save(); },
    teachers: async () => list(mem.teachers),
    classes: async () => list(mem.classes),
    published: async () => list(mem.classes).filter(c => c.status === 'published'),
    reviewTeacher: async (u, d) => { Object.assign(mem.teachers[u], d); save(); },
    reviewClass: async (i, d) => { Object.assign(mem.classes[i], d); save(); }
  };
}
export const connect = async () => window.SANAA_FIREBASE ? firebaseApi(window.SANAA_FIREBASE) : demoApi();
