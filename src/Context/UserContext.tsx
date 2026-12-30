import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactElement,
  type SetStateAction,
} from "react";
import type { UserI } from "../Types/user";
import { getMyProfile } from "../Services/userService";
import { authContext } from "./AuthContext";

type userContextType = {
  user: UserI | null;
  setUser: React.Dispatch<SetStateAction<UserI | null>>;
};

export const userContext = createContext<userContextType | null>(null);
export default function UserContextProvider({
  children,
}: {
  children: ReactElement;
}) {
  const [user, setUser] = useState<UserI | null>(null);
  const {userToken} = useContext(authContext)!
  async function getProfile() {
    try {
      const { data } = await getMyProfile();
      setUser(data.data.user);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
   if(userToken){
    getProfile()
   }
  }, [userToken]);

  return (
    <userContext.Provider value={{ user, setUser }}>
      {children}
    </userContext.Provider>
  );
}
