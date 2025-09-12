import axios, { AxiosError } from "axios";

const API_BASE_URL = "http://localhost:8000";
export interface Photo {
  uri: string;
  width: number;
  height: number;
}
export interface ApiResponseSuccess {
  success: true;
  message: string;
  // You might have other properties here, e.g., `userId` or `confidence`
  // id?: string;
}
export interface ApiResponseFailure {
  success: false;
  message: string;
}
export type ApiResponse = ApiResponseSuccess | ApiResponseFailure;

export async function registerFace(photo: Photo): Promise<ApiResponse> {
  try {
    const formData = new FormData();
    formData.append("photo", {
      uri: photo.uri,
      type: "image/jpeg",
      name: "face.jpg",
    } as unknown as Blob); // Type assertion is needed here for `FormData`

    const response = await axios.post<ApiResponse>(
      `${API_BASE_URL}/register`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error(
        "Registration error:",
        error.response?.data || error.message
      );
      throw new Error(error.response?.data?.message || "Registration failed");
    }
    console.error("Unexpected error:", error);
    throw error;
  }
}
export async function recognizeFace(photo: Photo): Promise<ApiResponse> {
  try {
    const formData = new FormData();
    formData.append("photo", {
      uri: photo.uri,
      type: "image/jpeg",
      name: "face.jpg",
    } as unknown as Blob);

    const response = await axios.post<ApiResponse>(
      `${API_BASE_URL}/recognize`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error(
        "Recognition error:",
        error.response?.data || error.message
      );
      throw new Error(error.response?.data?.message || "Recognition failed");
    }
    console.error("Unexpected error:", error);
    throw error;
  }
}
