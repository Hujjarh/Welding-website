import {initializeApp} from "firebase/app";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
    apiKey: "wgKnm2Tp3MOfiFsozCW2D6ri5KPFbSo3Uu1sVHqW",
    authDomain: "welding-business.firebaseapp.com",
    projectId: "welding-business-e5ddf",
    storageBucket: "welding-business.appspot.com",
    messagingSenderId: "748337969721",
    appId: "BDB_ixqm4Wqk3XM9qR-lO54id92tkxN3yo_fqq96DjLKnSbAHLMZbkgg9clUIPLjZfMFMNsat2PxU1gHpf8kjx8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);