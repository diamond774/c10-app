import { create } from 'zustand';
interface userState {
    email: string;
    setEmail:(value:string)=>void;
    firstname: string;
    setFirstname:(value:string)=>void;
    lastname: string;
    setLastname:(value:string)=>void;
    setproduct:(value:[])=>void;
    userName:string
    profilePicture:string
    age:number
    isVerified:boolean
     product:[]
}



export const useUser = create<userState>((set) => ({
    email: '',
    firstname: '',
    lastname: '',
     userName:"",
    profilePicture:"",
    age: 0,
    isVerified:false,
    user:{},
    product:[],
    setEmail: (newEmail:string) => set({ email: newEmail }),
    setFirstname: (newFirstname:string) => set({ firstname: newFirstname }),
    setLastname: (newLastname:string) => set({ lastname: newLastname }),
     setproduct: (newproduct:[]) => set({ product: newproduct })
}))

//const useBear = create((set) => ({
 // bears: 0,
 // increasePopulation: () => set((state:number) => ({ bears: state.bears + 1 })),
 // removeAllBears: () => set({ bears: 0 }),
 // updateBears: (newBears:number) => set({ bears: newBears }),
//}))