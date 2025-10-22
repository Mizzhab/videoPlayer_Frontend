import { commonApi } from "./commonApi"
import {serverurl} from "./serverurl"

export const addVideoApi = async (reqBody) =>{
    return await commonApi('POST', `${serverurl}/video` , reqBody)
}

export const getAllVideoApi = async ()=>{
    return await commonApi('GET', `${serverurl}/video`)
}

export const deleteVideoApi = async(id)=>{
    return await commonApi('DELETE', `${serverurl}/video/${id}`)
}

export const addHistoryApi = async (reqBody)=>{
    return await commonApi('POST', `${serverurl}/history`, reqBody)
}

export const getAllHistoryApi = async ()=>{
    return await commonApi('GET', `${serverurl}/history`)
}

export const deleteHistoryApi = async(id)=>{
    return await commonApi('DELETE', `${serverurl}/history/${id}`)
}

export const addCategoryApi = async(reqBody)=>{
    return await commonApi('POST', `${serverurl}/category`, reqBody)
}

export const getAllCategoryApi = async()=>{
    return await commonApi('GET', `${serverurl}/category`)
}

export const deleteCategoryApi = async(id)=>{
    return await commonApi('DELETE', `${serverurl}/category/${id}`)
}

export const AddVideoCategoryApi = async(id, reqBody)=>{
    return await commonApi('PUT', `${serverurl}/category/${id}`, reqBody)
}