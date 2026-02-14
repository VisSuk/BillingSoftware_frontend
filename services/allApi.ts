import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"

//REQUEST HEADER FUNCTION
const getAuthHeader = () => {
    const token = localStorage.getItem("token")

    return {
        // "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    }
}

export const handleRegisterApi = async (reqBody: any) => {
    console.log("Inside register API")
    return await commonApi("POST", `${serverUrl}/register`, reqBody, { "Content-Type": "application/json" })
}

//USER LOGIN
export const handleLoginApi = async (reqBody: any) => {
    console.log("Inside Login API")
    return await commonApi("POST", `${serverUrl}/login`, reqBody, { "Content-Type": "application/json" })
}

//DASHBOARD STATS
export const fetchDashboardApi = async () => {
  return await commonApi("GET",`${serverUrl}/dashboard`,null,getAuthHeader()
  )
}

//PROFILE - EDIT
export const editProfileApi = async (reqBody: any) => {
    console.log("Inside Profile Edit API")
    return await commonApi("PUT", `${serverUrl}/user/edit`, reqBody, getAuthHeader())
}

//PASSWORD - RESET
export const resetPasswordApi = async (reqBody: any) => {
    console.log("Inside Reset Password API")
    return await commonApi("PUT", `${serverUrl}/password/reset`, reqBody, getAuthHeader())
}

export const fetchMerchantsApi = async () => {
    console.log("Inside Fetch Merchants API")
    return await commonApi("GET", `${serverUrl}/allMerchants`, null, getAuthHeader())
}

export const fetchPaymentHistoryApi = async () => {
    console.log("Inside Fetch PaymentHistory API")
    return await commonApi("GET", `${serverUrl}/payments`, null, getAuthHeader())
}

export const fetchDuePaymentsApi = async () => {
    console.log("Inside Fetch PaymentHistory API")
    return await commonApi("GET", `${serverUrl}/payments/due`, null, getAuthHeader())
}

// SUBSCRIPTIONS - FETCH ACTIVE
export const fetchActiveSubsApi = async (searchTerm) => {
    console.log("Inside Fetch Active Subs")
    const url = searchTerm?  `${serverUrl}/subscriptions/active?search=${searchTerm}`
    : `${serverUrl}/subscriptions/active`
    return await commonApi('GET', url, null, getAuthHeader())
}