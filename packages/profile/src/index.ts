import {AddressBook} from "./address-book.js";
import {ProfileSummariesApi} from "./summaries.js";
import { RestResource, ServiceApi, UnsupportedOperationError, multipart, type Identifier, type QueryParams, type RequestOptions } from "@faiber/sdk-core";
import type * as T from "./types.js";
type R<E extends T.ProfileRecord, C, U, L, S> = RestResource<E, C, U, L, S>;
import { ProfileOperations } from "./operations.js";
export interface RegionLookup {
    level:"country"|"province"|"city";
    q?:string;
    ids?:readonly string[];
    country_id?:string;
    province_id?:string;
    page?:number;
    size?:number;
}
export interface RegionLabel{
    id:string;
    name:string;
    country_id:string|null;
    country_name:string|null;
    province_id:string|null;
    province_name:string|null;
}
export interface RegionPage{total:number;items:RegionLabel[]}
export class ProfileApi extends ServiceApi {
    /** Active location labels with their full parent path. Requires profile:region:list. */
    regions(input:RegionLookup, options?:RequestOptions){
        const {level,q,ids,page,size,country_id,province_id}=input;
        if(ids && (!ids.length || ids.length>60 || ids.some(id=>!id.trim() || id.includes(","))))
            throw new RangeError("Choose 1 to 60 location IDs");
        return this.client.get<RegionPage>("/api/v1/regions",{level,q,ids:ids?.join(","),page,size,country_id,province_id},options);
    }
    readonly addressBook=new AddressBook(this.client);
    readonly summaries = new ProfileSummariesApi(this.client);
    /** Resolves 1–200 authenticated sandbox user IDs to active profile names. Requires profile:lookup; invalid batches return 400. Scope eligible membership through Task before calling. */
    resolvePeople(data: T.ResolvePeopleInput, options?: RequestOptions<T.ResolvePeopleInput>) { return this.client.post<T.ResolvePeopleResponse, T.ResolvePeopleInput>("/api/v1/profile/people/resolve", data, options); }
    readonly operations = new ProfileOperations(this.client);
    readonly profiles = new RestResource<T.Profile, T.CreateProfileInput, T.UpdateProfileInput, T.ProfileListResponse, T.ProfileResponse>(this.client, "/api/v1/profile", { supported: ["list", "show", "update", "delete"] });
    readonly countries: R<T.Country, T.CreateCountryInput, T.UpdateCountryInput, T.CountryListResponse, T.CountryResponse> = new RestResource(this.client, "/api/v1/country", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly provinces: R<T.Province, T.CreateProvinceInput, T.UpdateProvinceInput, T.ProvinceListResponse, T.ProvinceResponse> = new RestResource(this.client, "/api/v1/province", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly cities: R<T.City, T.CreateCityInput, T.UpdateCityInput, T.CityListResponse, T.CityResponse> = new RestResource(this.client, "/api/v1/city", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly settings: R<T.Setting, T.CreateSettingInput, T.UpdateSettingInput, T.SettingListResponse, T.SettingResponse> = new RestResource(this.client, "/api/v1/setting", { supported: ["list", "create"] });
    readonly surveys: R<T.Survey, T.CreateSurveyInput, T.UpdateSurveyInput, T.SurveyListResponse, T.SurveyResponse> = new RestResource(this.client, "/api/v1/survey", { supported: ["list", "create"] });
    readonly work: R<T.Work, T.CreateWorkInput, T.UpdateWorkInput, T.WorkListResponse, T.WorkResponse> = new RestResource(this.client, "/api/v1/work", { supported: [] });
    readonly education = new RestResource<T.EducationOption, T.CreateEducationOptionInput, never, T.EducationLookupResponse, T.EducationOptionResponse>(this.client, "/api/v1/education", { supported: ["list", "create"] });
    readonly customTypes = new RestResource<T.CustomType, T.CreateCustomTypeInput, T.UpdateCustomTypeInput, T.CustomTypeListResponse, T.CustomTypeResponse>(this.client, "/api/v1/custom-type", { supported: ["list", "show", "create", "update", "delete"] });
    readonly greetings: R<T.Greeting, T.CreateGreetingInput, T.UpdateGreetingInput, T.GreetingListResponse, T.GreetingResponse> = new RestResource(this.client, "/api/v1/greetings", { supported: [] });
    /** Lists profiles with merged role records, active status, enrollment state, and role/status filters. */
    listProfiles(params?: T.ProfileListQuery, options?: RequestOptions) { return this.client.get<T.ProfileListResponse>("/api/v1/profile", params, options); }
    /** Searches live profile email, names, phone, national code, or exact short ID.
     * @param input Search text, optional role, filters, sorting and pagination.
     * @param options Axios headers, timeout and cancellation signal.
     * @returns Full Axios response with profiles, short_id and pagination metadata.
     * Requires profile:read. Case and Persian/Arabic variants are normalized; all short-ID
     * collisions are returned. HTTP failures reject with AxiosError; cancellation is preserved.
     */
    searchProfiles(input: T.ProfileSearchInput, options?: RequestOptions) { return this.filterProfiles(input, options); }
    /** Lists any profile role with live core/property/trusted-event filters, applied before pagination.
     * Requires profile:read. Invalid paths/clauses return 400; unavailable configured fields return 400.
     * Returns the full Axios response. Accepts cancellation, headers and timeout options.
     */
    filterProfiles(input: T.FilterProfilesInput, options?: RequestOptions) {
        return this.listProfiles({
            ...(input.page === undefined ? {} : { page: input.page }),
            ...(input.per_page === undefined ? {} : { per_page: input.per_page }),
            ...(input.role === undefined ? {} : { "filter[role]": input.role }),
            ...(input.search === undefined ? {} : { "filter[search]": input.search }),
            filters: JSON.stringify(input.filters ?? []),
            ...(input.sort === undefined ? {} : { sort: input.sort.map(s => `${s.dir === "desc" ? "-" : ""}${s.path}`).join(",") })
        }, options);
    }
    byRole(role: T.ProfileRole, params?: QueryParams, options?: RequestOptions) { return this.client.get<T.ProfileListResponse>(`/api/v1/profile/${role}`, params, options); }
    /** Reads the profile whose canonical owner is the supplied IDP user UUID. */
    profileByUserId(userId: Identifier, options?: RequestOptions) { return this.client.get<T.ProfileResponse>(`/api/v1/profile/${encodeURIComponent(userId)}`, undefined, options); }
    full(userId: Identifier, options?: RequestOptions) { return this.client.get<T.FullProfileResponse>(`/api/v1/profile/${encodeURIComponent(userId)}/full`, undefined, options); }
    admin(userId: Identifier, options?: RequestOptions) { return this.client.get<T.AdminProfileResponse>(`/api/v1/profile/${encodeURIComponent(userId)}/admin`, undefined, options); }
    /** Apply selected language fields and job after reviewing the linked profile.
     * @param userId IDP user UUID, subject to profile:update and profile visibility.
     * @param revision Unquoted name_job_revision from admin. Stale reviews return 412.
     * @param changes Omitted fields survive. Null clears only the specified value.
     * @param options Authentication and request overrides.
     * @returns The updated profile in data.profile.
     */
    updateNames(userId:Identifier,revision:string,changes:T.ProfileNameChanges,options?:RequestOptions<T.ProfileNameChanges>){
      if(!/^[a-f0-9]{64}$/.test(revision))throw new RangeError("Invalid name revision");
      if(!Object.keys(changes).length||Object.keys(changes).some(key=>!["first_name","last_name","job"].includes(key)))throw new RangeError("Expected name or job fields");
      return this.client.patch<T.ProfileResponse,T.ProfileNameChanges>("/api/v1/profile/"+encodeURIComponent(userId),changes,{...options,headers:{...options?.headers,"If-Match":'"'+revision+'"'}});
    }

    /**
     * Fetch a profile avatar as binary image data.
     *
     * The read route is public so stored avatar URLs work in normal image
     * elements. The service still validates that `key` belongs to the supplied
     * profile ID and returns 403 for mismatches or unsafe paths, and 404 when
     * the object does not exist. Standard Axios cancellation and timeout
     * options are accepted as the final argument.
     */
    avatar(id: Identifier, key: string, options?: RequestOptions) { return this.client.get<Blob>(`/api/v1/profile-media/${encodeURIComponent(id)}/avatar`, { key }, { responseType: "blob", ...options }); }
    media(id: Identifier, key: string, options?: RequestOptions) { return this.client.get<Blob>(`/api/v1/profile/${encodeURIComponent(id)}/media`, { key }, { responseType: "blob", ...options }); }
    /** Updates by IDP user UUID first, then by local Profile UUID as a fallback. Omission preserves values; only job has explicit null-clearing in this general patch model. */
    updateProfile(userId: Identifier, data: T.ProfilePatchInput, options?: RequestOptions<T.ProfilePatchInput>) { return this.client.patch<T.ProfileResponse, T.ProfilePatchInput>(`/api/v1/profile/${encodeURIComponent(userId)}`, data, options); }
    /** Explicit alias for updateProfile that makes the required identifier unambiguous. */
    updateProfileByUserId(userId: Identifier, data: T.ProfilePatchInput, options?: RequestOptions<T.ProfilePatchInput>) { return this.updateProfile(userId, data, options); }
    setStatus(id: Identifier, data: T.ProfileStatusInput, options?: RequestOptions<T.ProfileStatusInput>) { return this.client.put<T.ProfileResponse, T.ProfileStatusInput>(`/api/v1/profile/${encodeURIComponent(id)}/status`, data, options); }
    personalInformation(id: Identifier, data: T.PersonalInformationInput, options?: RequestOptions<T.PersonalInformationInput>) { return this.client.put<T.ProfileResponse, T.PersonalInformationInput>(`/api/v1/profile/update/personal-information/${encodeURIComponent(id)}`, data, options); }
    /** Atomic update by IDP user UUID (profile:update). Omission preserves, null clears.
     * 404: missing profile; 422: invalid education/referral/attendance/level values. */
    educationInformation(userId: Identifier, data: T.EducationInformationInput, options?: RequestOptions<T.EducationInformationInput>) { return this.operations.educationUpdatePut(userId, data, options); }
    /** Active {id,name} education lookup; requires profile:read. */
    listEducations(options?: RequestOptions) { return this.operations.educationIndexGet(options); }
    /** Typed attendance options and active referral codes; requires profile:read. */
    educationDependencies(options?: RequestOptions) { return this.operations.educationDependenciesGet(options); }
    setProperties(id: Identifier, properties: T.ProfileProperties, options?: RequestOptions<T.ProfilePropertiesInput>) { return this.client.put<T.ProfilePropertiesResponse, T.ProfilePropertiesInput>(`/api/v1/profile/${encodeURIComponent(id)}/properties`, { properties }, options); }
    /** Legacy full list. Requires profile:address:read. Use addressBook.list for labels only. */
    addresses(id: Identifier, options?: RequestOptions) { return this.client.get<T.ProfileAddressListResponse>(`/api/v1/profile/get/address/${encodeURIComponent(id)}`, undefined, options); }
    /** Legacy title-based replacement requires both create and update. Prefer addressBook.update. */
    saveAddress(id: Identifier, data: T.SaveProfileAddressInput, options?: RequestOptions<T.SaveProfileAddressInput>) { return this.client.put<T.ProfileAddressMutationResponse, T.SaveProfileAddressInput>(`/api/v1/profile/add/address/${encodeURIComponent(id)}`, data, options); }
    deleteAddress(id: Identifier, title: string, options?: RequestOptions) { return this.client.delete<T.ProfileAddressMutationResponse>(`/api/v1/profile/${encodeURIComponent(id)}/delete/address/${encodeURIComponent(title)}`, options); }
    myAddresses(options?: RequestOptions) { return this.client.get<T.ProfileAddressListResponse>("/api/v1/profile/me/addresses", undefined, options); }
    saveMyAddress(data: T.SaveProfileAddressInput, options?: RequestOptions<T.SaveProfileAddressInput>) { return this.client.put<T.ProfileAddressMutationResponse, T.SaveProfileAddressInput>("/api/v1/profile/me/addresses", data, options); }
    deleteMyAddress(title: string, options?: RequestOptions) { return this.client.delete<T.ProfileAddressMutationResponse>(`/api/v1/profile/me/addresses/${encodeURIComponent(title)}`, options); }
    uploadAvatar(id: Identifier, file: Blob, options?: RequestOptions<FormData>) { return this.client.post<T.ProfileMediaResponse, FormData>(`/api/v1/profile/${encodeURIComponent(id)}/avatar`, multipart({ file }), options); }
    deleteAvatar(id: Identifier, options?: RequestOptions) { return this.client.delete<T.ProfileMediaDeleteResponse>(`/api/v1/profile/${encodeURIComponent(id)}/avatar`, options); }
}
export * from "./types.js";
export * from "@faiber/sdk-core";
export * from "./operations.js";
export * from "./operations.types.js";

export * from "./contracts.types.js";

export * from "./summaries.js";
export * from "./summaries.types.js";

export * from "./wire.types.js";
export * from "./address-book.js";
export type { FitnessOrder as FitnessOrderSummary, FitnessCatalogItem as ManagedFitnessCatalogItem, FitnessOffer } from "./fitness-admin.js";
