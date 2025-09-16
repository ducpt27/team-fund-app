import { axiosInstance } from "@/common/axiosInstance";

class UserService {
  static login(data: any) {
    return axiosInstance.post("/user/authen/login", data);
  }
  static refreshToken(refreshToken: string) {
    return axiosInstance.post(
      "/user/authen/refresh",
      {
        refresh_token: refreshToken,
      },
      {}
    );
  }
  static logout() {
    return axiosInstance.post("/user/authen/logout");
  }
  static register(data: any) {
    return axiosInstance.post("/user/authen/register", data);
  }
}

export default UserService;
