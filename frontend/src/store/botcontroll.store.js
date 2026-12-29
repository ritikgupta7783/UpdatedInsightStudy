import { create } from "zustand";
import axiosInstance from "../lib/axios.js";
import toast from "react-hot-toast";
import { getSessionId } from "../lib/session.js";


export const usebotstore = create((set, get) => ({

    isresponseload:false,

    
  
    // getresponse: async (query, image) => {
    //     set({ isresponseload: true });
    //     try {
    //         const sessionId = getSessionId();
    //         let imgText = null;
            
    //         if (image) {
    //             const formData = new FormData();
    //             formData.append('image', image);
                
    //             const imgres = await axiosInstance.post("/bot/upload",formData, {
    //                 headers: {
    //                     'Content-Type': 'multipart/form-data'
    //                 }
    //             });
    //             imgText = imgres.data; // Assuming OCR text is in reply
    //         }
            
    //         const res = await axiosInstance.post("/bot/chat", {
    //             message: query,
    //             sessionId: sessionId,
    //             ...(imgText && { imageText: imgText }) // Include OCR text if exists
    //         });
            
    //         return res.data;
    //     } catch (error) {
    //         console.log("error in usebotstore.js/getresponse", error);
    //         toast.error(error.response?.data?.message || error.message);
    //         throw error; // Re-throw to handle in component
    //     } finally {
    //         set({ isresponseload: false });
    //     }
    // },

    getresponse: async (query, image) => {
        set({ isresponseload: true });
        try {
            const sessionId = getSessionId();
            let endpoint = "/bot/chat";
            let payload = {
                message: query,
                sessionId: sessionId
            };
    
            // If image is provided, handle it first
            if (image) {
                // Create form data for image upload
                const imageFormData = new FormData();
                imageFormData.append('image', image);
                imageFormData.append('sessionId', sessionId);
                imageFormData.append('message', query);
    
                // Upload image and get OCR text
                const imgResponse = await axiosInstance.post("/bot/upload", imageFormData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
    
                // The server has already answered the question together with the image.
                if (imgResponse.data.includesQuestion) return imgResponse.data;

                // Older server: send the image result back as context.
                if (imgResponse.data.success) {
                    // If we got OCR text, add it to the chat payload
                    if (imgResponse.data.reply) {
                        payload.message = query ? 
                            `${query}\n\n[Image context]: ${imgResponse.data.reply}` : 
                            `[Image content]: ${imgResponse.data.reply}`;
                    }
                }
            }
    
            // Make the chat request
            const response = await axiosInstance.post(endpoint, payload);
            
            if (!response.data.success) {
                throw new Error(response.data.error || "Failed to get response");
            }
    
            return {
                ...response.data,
                sessionId: response.data.sessionId || sessionId
            };
        } catch (error) {
            console.error("Error in chatbot communication:", error);
            
            // More detailed error handling
            const errorMessage = error.response?.data?.error || 
                                 error.response?.data?.message || 
                                 error.message || 
                                 "An unknown error occurred";
            
            toast.error(errorMessage);
            throw error;
        } finally {
            set({ isresponseload: false });
        }
    },
    
}));

