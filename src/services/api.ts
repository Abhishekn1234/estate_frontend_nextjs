import type { AxiosResponse } from "axios";
import api, { refreshAccessToken } from "@/lib/api";
import type { ApiEnvelope, CursorPage } from "@/types/api";
import type { LoginInput, RegisterInput, User } from "@/types/auth";
import type { Inquiry, InquiryStatus } from "@/types/inquiry";
import type {
  Property,
  PropertyImage,
  PropertyInput,
  PropertyListResult,
  PropertyListParams,
  PropertySummary,
} from "@/types/property";
import type { SavedPropertyEntry } from "@/types/saved-property";

async function getData<T>(
  request: Promise<AxiosResponse<ApiEnvelope<T>>>,
): Promise<T> {
  const response = await request;
  if (!response.data || response.data.success !== true || !("data" in response.data)) {
    throw new Error(
      response.data?.message || "The API returned an unexpected response. Please try again.",
    );
  }
  return response.data.data;
}

type AuthResult = { user: User; accessToken: string };

function validateAuthResult(result: AuthResult): AuthResult {
  if (
    !result ||
    typeof result.accessToken !== "string" ||
    !result.accessToken ||
    !result.user ||
    typeof result.user.id !== "string" ||
    typeof result.user.name !== "string"
  ) {
    throw new Error(
      "The API accepted the request but did not return the required login session. Please contact support.",
    );
  }

  return result;
}

let currentUserRequest: Promise<User> | null = null;

export const authApi = {
  login: (input: LoginInput) =>
    getData(api.post<ApiEnvelope<AuthResult>>("/auth/login", input))
      .then(validateAuthResult),
  register: (input: RegisterInput) =>
    getData(api.post<ApiEnvelope<AuthResult>>("/auth/register", input))
      .then(validateAuthResult),
  currentUser: () => {
    currentUserRequest ??= getData(api.get<ApiEnvelope<User>>("/auth/me"))
      .finally(() => {
        currentUserRequest = null;
      });
    return currentUserRequest;
  },
  refresh: async () => ({
    accessToken: await refreshAccessToken(),
  }),
  logout: () =>
    getData(api.post<ApiEnvelope<null>>("/auth/logout")),
};

export const propertyApi = {
  list: (params: PropertyListParams = {}) =>
    getData(api.get<ApiEnvelope<PropertyListResult>>("/properties", { params })),
  mine: (limit = 50) =>
    getData(api.get<ApiEnvelope<PropertyListResult>>("/properties/mine", {
      params: { limit },
    })),
  get: (propertyId: string) =>
    getData(api.get<ApiEnvelope<Property>>(`/properties/${propertyId}`)),
  similar: (propertyId: string) =>
    getData(api.get<ApiEnvelope<PropertySummary[]>>(
      `/properties/${propertyId}/similar`,
    )),
  create: (input: PropertyInput) =>
    getData(api.post<ApiEnvelope<Property>>("/properties", input)),
  update: (propertyId: string, input: PropertyInput) =>
    getData(api.put<ApiEnvelope<Property>>(`/properties/${propertyId}`, input)),
  remove: (propertyId: string) =>
    getData(api.delete<ApiEnvelope<null>>(`/properties/${propertyId}`)),
  addImages: (propertyId: string, images: FormData) =>
    getData(api.post<ApiEnvelope<PropertyImage[]>>(
      `/properties/${propertyId}/images`,
      images,
    )),
  removeImage: (propertyId: string, imageId: string) =>
    getData(api.delete<ApiEnvelope<null>>(
      `/properties/${propertyId}/images/${imageId}`,
    )),
};

export const savedPropertyApi = {
  status: (propertyId: string) =>
    getData(api.get<ApiEnvelope<{ saved: boolean }>>(
      `/saved-properties/${propertyId}`,
    )),
  list: (limit = 12, cursor?: string) =>
    getData(api.get<ApiEnvelope<CursorPage<SavedPropertyEntry>>>(
      "/saved-properties",
      { params: { limit, ...(cursor ? { cursor } : {}) } },
    )),
  save: (propertyId: string) =>
    getData(api.post<ApiEnvelope<unknown>>(`/saved-properties/${propertyId}`)),
  remove: (propertyId: string) =>
    getData(api.delete<ApiEnvelope<null>>(`/saved-properties/${propertyId}`)),
};

export const inquiryApi = {
  create: (propertyId: string, message: string) =>
    getData(api.post<ApiEnvelope<Inquiry>>("/inquiries", {
      propertyId,
      message,
    })),
  mine: (limit = 12, cursor?: string) =>
    getData(api.get<ApiEnvelope<CursorPage<Inquiry>>>("/inquiries/mine", {
      params: { limit, ...(cursor ? { cursor } : {}) },
    })),
  received: (limit = 12, cursor?: string) =>
    getData(api.get<ApiEnvelope<CursorPage<Inquiry>>>("/inquiries/received", {
      params: { limit, ...(cursor ? { cursor } : {}) },
    })),
  updateReceivedStatus: (inquiryId: string, status: Exclude<InquiryStatus, "PENDING">) =>
    getData(api.patch<ApiEnvelope<{ id: string; status: InquiryStatus }>>(
      `/inquiries/${inquiryId}/status`,
      { status },
    )),
};
