import { useAuth } from "./useAuth";

const useProfile = () => {
  const { user } = useAuth();
  return user;
};

export default useProfile;
