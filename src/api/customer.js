import { get, post } from "@/utils/request";

export function getCustomerPage(data) {
  return get("/wjapp/wjMobile/customer/page", { ...data });
}
export function getCustomerDetail(data) {
  return get("/wjapp/wjMobile/customer/detail", data);
}
export function getCustomerBaseInfo(data) {
  return get("/wjapp/wjMobile/customer/baseInfo", data);
}
export function editCustomer(data) {
  return post("/wjapp/wjMobile/customer/edit", data);
}
export function addOutworkPlan(data) {
  return post("/wjapp/wjMobile/outwork/add", data);
}

// 算力设备分页
export function getStoreDevicePage(data) {
  return get("/wjapp/wjMobile/storeDevice/page", data);
}

// 算力设备新增
export function addStoreDevice(data) {
  return post("/wjapp/wjMobile/storeDevice/add", data);
}

// 算力设备编辑
export function editStoreDevice(data) {
  return post("/wjapp/wjMobile/storeDevice/edit", data);
}

// 算力设备删除
export function removeStoreDevice(data) {
  return post("/wjapp/wjMobile/storeDevice/delete", data);
}
