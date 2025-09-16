import { axiosInstance } from "@/common/axiosInstance";

class ConfigService {
  static getDetailCompanyByTaxCode(taxCode: string) {
    return axiosInstance.get(`/config/tax-payer/get/${taxCode}`, {
      hiddenToastError: true,
    });
  }
  static getTaxCode = (params: any) => {
    return axiosInstance.get("/config/tax-payer/search", {
      params,
    });
  };
}

export default ConfigService;
