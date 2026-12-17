import {PageBlocks} from "./blocks.js";
export * from "./blocks.js";
import {ProductCatalog} from "./catalog.js";
export * from "./catalog.js";
import {ModulesReportsApi} from "./reports.js";
import {SearchAppearanceApi} from "./search-appearance.js";
import {SiteApi} from "./site.js";
import type { SubmissionFilters, SubmissionIndex, SubmissionDetail, SubmissionDecision } from "./types.js";
import type { FulfillmentInput, StockTransferInput, StockTransferReceipt, StockAdjustmentInput, StockMovement } from "./types.js";
import type { ModulesOrderResponse } from "./contracts.types.js";
import type { ApiEnvelope } from "@faiber/sdk-core";
import type { BlogIndexQuery, BlogIndex, ManagedBlogPost, BlogDraftRoute, EditorialQuery, EditorialIndex, EditorialHistory, EditorialHistoryQuery, ReviewNote, ReviewNoteInput } from "./types.js";
import type { ModulesPublicRoutesResponse } from "./contracts.types.js";
import type { EmallsCatalogPreview, EmallsPreviewQuery } from "./types.js";
import type * as O from "./operations.types.js";
import { RestResource, ServiceApi, type Identifier, type QueryParams, type RequestOptions, } from "@faiber/sdk-core";
import type { HostedCatalogQuery, CategoryListResponse, TagListResponse, SeoContentListResponse, AttachCategoryInput, AttachTagInput, AuditLogListResponse, Author, BlogPost, CartResponse, Category, CategoryAttachmentListResponse, CategoryAttachmentResponse, Comment, Content, ContentAttachmentListResponse, CreateAuthorInput, CreateBlogPostInput, CreateCategoryInput, CreateCommentInput, CreateContentInput, CreateInventoryInput, CreateModuleRequestInput, CreateOrderInput, CreatePricingInput, CreateProductInput, CreateProductVariantInput, CreateSampleInput, CreateSeoContentInput, CreateTagInput, CreateWarehouseInput, Inventory, ModuleRequest, Order, Pricing, Product, ProductListResponse, ProductResponse, ProductVariant, ProductVariantListResponse, ProductVariantQuery, ProductVariantResponse, ReplaceCartInput, Sample, SeoAttachmentListResponse, SeoContent, StockMovementListResponse, Tag, TagAttachmentListResponse, TagAttachmentResponse, UpdateAuthorInput, UpdateBlogPostInput, UpdateCategoryInput, UpdateCommentInput, UpdateContentInput, UpdateInventoryInput, UpdateModuleRequestInput, UpdateOrderInput, UpdatePricingInput, UpdateProductInput, UpdateProductVariantInput, UpdateSampleInput, UpdateSeoContentInput, UpdateTagInput, UpdateWarehouseInput, Warehouse, } from "./types.js";
import type { AgentProposal, AutocompleteQuery, AutocompleteResponse, ContentDocument, ContentDocumentQuery, ContentRevision, ImportContentCategoryInput, ImportContentDocumentInput, ModulesAuthSelf, ModulesMediaPurpose, ModulesMediaUploadResponse, ModulesRouteContract, ModulesSettings, PublicContentCategory, PublicContentListResponse, PublicContentQuery, RunModulesAgentInput, UpdateModulesSettingsInput, WriteContentDocumentInput } from "./types.js";
function orderTag(tag: string) {
    if (!/^(?:"[\w-]{1,128}"|[\w-]{1,128})$/.test(tag)) throw new TypeError("Review the current order before updating it.");
    return tag.startsWith('"') ? tag : '"' + tag + '"';
}
function targetPath(base: string, host: string, id: Identifier): string {
    return `${base}/${encodeURIComponent(host)}/${encodeURIComponent(id)}`;
}
import { ModulesOperations } from "./operations.js";
export class ModulesApi extends ServiceApi {
    readonly operations = new ModulesOperations(this.client);
    readonly blocks=new PageBlocks(this.client);
    readonly catalog=new ProductCatalog(this.client);
    readonly reports = new ModulesReportsApi(this.client);
    readonly site = new SiteApi(this.client);
    readonly searchAppearance = new SearchAppearanceApi(this.client);
    /** List metadata with modules:request_log:list. Contact previews additionally require modules:request_log:read. */
    submissionIndex(params?:SubmissionFilters,options?:RequestOptions){
        return this.client.get<SubmissionIndex>("/api/v1/manage/submissions",params,options);
    }
    /** Retrieve one entry and its decision history with modules:request_log:read. */
    submission(id:Identifier,options?:RequestOptions){
        return this.client.get<SubmissionDetail>("/api/v1/manage/submissions/"+encodeURIComponent(id),undefined,options);
    }
    /** Requires modules:request_log:review and modules:request_log:read. A stale revision yields HTTP 409. */
    reviewSubmission(id:Identifier,input:SubmissionDecision,options?:RequestOptions<SubmissionDecision>){
        return this.client.patch<SubmissionDetail,SubmissionDecision>("/api/v1/manage/submissions/"+encodeURIComponent(id),input,options);
    }
    /** Requires modules:order:read and modules:order:update. Stock changes with the order in one transaction. */
    updateReviewedOrder(id:Identifier, status:1|2|3, etag:string, options?: RequestOptions<{status:number}>) {
        return this.client.patch<ModulesOrderResponse,{status:number}>("/api/v1/shop/orders/"+encodeURIComponent(id),{status},
            {...options,headers:{...options?.headers,"If-Match":orderTag(etag)}});
    }
    /** Requires modules:order:read and modules:order:fulfill. Keep request_id for retries. */
    fulfillOrder(id:Identifier, input:FulfillmentInput, etag:string, options?:RequestOptions<FulfillmentInput>) {
        if(input.stage==="dispatched" && (!input.tracking.trim()||!input.carrier.trim())) throw new TypeError("A carrier and tracking number are required.");
        return this.client.post<ModulesOrderResponse,FulfillmentInput>("/api/v1/shop/orders/"+encodeURIComponent(id)+"/fulfillment",input,
            {...options,headers:{...options?.headers,"If-Match":orderTag(etag)}});
    }
    /** Requires modules:inventory:read and modules:inventory:transfer. Reserved units cannot move. */
    transferStock(input:StockTransferInput, options?:RequestOptions<StockTransferInput>) {
        if (!Number.isSafeInteger(input.quantity)||input.quantity<1||input.source.id===input.destination.id||input.quantity>input.source.quantity-input.source.reserved) throw new RangeError("Invalid transfer quantity or destination.");
        return this.client.post<ApiEnvelope<StockTransferReceipt>,StockTransferInput>("/api/v1/inventory/transfers",input,options);
    }
    /** Requires modules:stock_movement:create. ADJUST sets a physical count, including reserved units. */
    adjustStock(input:StockAdjustmentInput, options?:RequestOptions<StockAdjustmentInput>) {
        if (!Number.isSafeInteger(input.quantity)||input.quantity<0||(input.type!=="ADJUST"&&input.quantity===0)) throw new RangeError("Invalid stock quantity.");
        return this.client.post<ApiEnvelope<StockMovement>,StockAdjustmentInput>("/api/v1/inventory/stock-movements",input,options);
    }
    /** Read catalog diagnostics with admin:catalog-index:read. The preview is local to Modules. */
    emallsCatalogPreview(query?: EmallsPreviewQuery, options?: RequestOptions) {
        return this.client.get<EmallsCatalogPreview>("/api/v1/catalog/emalls/preview", query, options);
    }
    readonly products = new RestResource<O.ProductShowProductGetResponseData, O.ProductCreateProductPostInput, O.ProductUpdateProductPatchInput, O.ProductListProductsGetResponse, O.ProductShowProductGetResponse, O.ProductListProductsGetQuery, O.ProductDeleteProductDeleteResponse>(this.client, "/api/v1/shop/products", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly variants = new RestResource<O.ProductShowVariantGetResponseData, O.ProductCreateVariantPostInput, O.ProductUpdateVariantPatchInput, O.ProductListVariantsGetResponse, O.ProductShowVariantGetResponse, O.ProductListVariantsGetQuery, O.ProductDeleteVariantDeleteResponse>(this.client, "/api/v1/shop/variants", { supported: ["list", "show", "update", "replace", "delete"] });
    readonly orders = new RestResource<O.OrderShowOrderGetResponseData, O.OrderCreateOrderPostInput, O.OrderUpdateOrderPatchInput, O.OrderListOrdersGetResponse, O.OrderShowOrderGetResponse, O.OrderListOrdersGetQuery, O.OrderDeleteOrderDeleteResponse>(this.client, "/api/v1/shop/orders", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly posts = new RestResource<O.BlogShowPostGetResponseData, O.BlogCreatePostPostInput, O.BlogUpdatePostPatchInput, O.BlogListPostsGetResponse, O.BlogShowPostGetResponse, O.BlogListPostsGetQuery, O.BlogDeletePostDeleteResponse>(this.client, "/api/v1/blog/posts", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    /** List the current non-deleted hosted catalog with literal search and server pagination. See HostedCatalogQuery; preserves full Axios response and caller authorization. */
    readonly categories = new RestResource<O.CategoryShowCategoryGetResponseData, O.CategoryCreateCategoryPostInput, O.CategoryUpdateCategoryPatchInput, O.CategoryListCategoriesGetResponse, O.CategoryShowCategoryGetResponse, O.CategoryListCategoriesGetQuery, O.CategoryDeleteCategoryDeleteResponse>(this.client, "/api/v1/categories", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    /** List the current non-deleted hosted catalog with literal search and server pagination. See HostedCatalogQuery; preserves full Axios response and caller authorization. */
    readonly tags = new RestResource<O.TagShowTagGetResponseData, O.TagCreateTagPostInput, O.TagUpdateTagPatchInput, O.TagListTagsGetResponse, O.TagShowTagGetResponse, O.TagListTagsGetQuery, O.TagDeleteTagDeleteResponse>(this.client, "/api/v1/tags", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly authors = new RestResource<O.AuthorShowAuthorGetResponseData, O.AuthorCreateAuthorPostInput, O.AuthorUpdateAuthorPatchInput, O.AuthorListAuthorsGetResponse, O.AuthorShowAuthorGetResponse, O.AuthorListAuthorsGetQuery, O.AuthorDeleteAuthorDeleteResponse>(this.client, "/api/v1/authors", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly contents = new RestResource<O.ContentShowContentGetResponseData, O.ContentCreateContentPostInput, O.ContentUpdateContentPatchInput, O.ContentListContentsGetResponse, O.ContentShowContentGetResponse, O.ContentListContentsGetQuery, O.ContentDeleteContentDeleteResponse>(this.client, "/api/v1/contents", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    /** List the current non-deleted hosted catalog with literal search and server pagination. See HostedCatalogQuery; preserves full Axios response and caller authorization. */
    readonly seo = new RestResource<O.SeoContentShowSeoContentGetResponseData, O.SeoContentCreateSeoContentPostInput, O.SeoContentUpdateSeoContentPatchInput, O.SeoContentListSeoContentsGetResponse, O.SeoContentShowSeoContentGetResponse, O.SeoContentListSeoContentsGetQuery, O.SeoContentDeleteSeoContentDeleteResponse>(this.client, "/api/v1/seo-contents", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly comments = new RestResource<O.CommentShowCommentGetResponseData, O.CommentCreateCommentPostInput, O.CommentUpdateCommentPatchInput, O.CommentListCommentsGetResponse, O.CommentShowCommentGetResponse, O.CommentListCommentsGetQuery, O.CommentDeleteCommentDeleteResponse>(this.client, "/api/v1/comments", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly requests = new RestResource<O.RequestShowRequestGetResponseData, O.RequestCreateRequestPostInput, O.RequestUpdateRequestPatchInput, O.RequestListRequestsGetResponse, O.RequestShowRequestGetResponse, O.RequestListRequestsGetQuery, O.RequestDeleteRequestDeleteResponse>(this.client, "/api/v1/requests", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly warehouses = new RestResource<O.InventoryShowWarehouseGetResponseData, O.InventoryCreateWarehousePostInput, O.InventoryUpdateWarehousePatchInput, O.InventoryListWarehousesGetResponse, O.InventoryShowWarehouseGetResponse, O.InventoryListWarehousesGetQuery, O.InventoryDeleteWarehouseDeleteResponse>(this.client, "/api/v1/inventory/warehouses", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly inventory = new RestResource<O.InventoryShowInventoryGetResponseData, O.InventoryCreateInventoryPostInput, O.InventoryUpdateInventoryPatchInput, O.InventoryListInventoriesGetResponse, O.InventoryShowInventoryGetResponse, O.InventoryListInventoriesGetQuery, O.InventoryDeleteInventoryDeleteResponse>(this.client, "/api/v1/inventory/inventories", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly pricing = new RestResource<O.ServicePricingShowPricingGetResponseData, O.ServicePricingCreatePricingPostInput, O.ServicePricingUpdatePricingPatchInput, O.ServicePricingListPricingGetResponse, O.ServicePricingShowPricingGetResponse, O.ServicePricingListPricingGetQuery, O.ServicePricingDeletePricingDeleteResponse>(this.client, "/api/v1/pricing", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    readonly samples = new RestResource<O.UserSampleShowSampleGetResponseData, O.UserSampleCreateSamplePostInput, O.UserSampleUpdateSamplePatchInput, O.UserSampleListSamplesGetResponse, O.UserSampleShowSampleGetResponse, O.UserSampleListSamplesGetQuery, O.UserSampleDeleteSampleDeleteResponse>(this.client, "/api/v1/samples", { supported: ["list", "show", "create", "update", "replace", "delete"] });
    /** Product variants. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    productVariants(productId: Identifier, params?: ProductVariantQuery, options?: RequestOptions) {
        return this.client.get<ProductVariantListResponse>(`/api/v1/shop/products/${encodeURIComponent(productId)}/variants`, params, options);
    }
    /** Create variant. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    createVariant(productId: Identifier, data: CreateProductVariantInput, options?: RequestOptions<CreateProductVariantInput>) {
        return this.client.post<ProductVariantResponse, CreateProductVariantInput>(`/api/v1/shop/products/${encodeURIComponent(productId)}/variants`, data, options);
    }
    /** Cart. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    cart(options?: RequestOptions) {
        return this.client.get<CartResponse>("/api/v1/shop/cart", undefined, options);
    }
    /** Replace cart. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    replaceCart(data: ReplaceCartInput, options?: RequestOptions<ReplaceCartInput>) {
        return this.client.put<CartResponse, ReplaceCartInput>("/api/v1/shop/cart", data, options);
    }
    /** Uploads an image or video asset into Modules-managed object storage. */
    /** Upload media asset. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    uploadMediaAsset(file: Blob, purpose: ModulesMediaPurpose, options?: RequestOptions<FormData>) {
        const data = new FormData();
        data.append("kind", purpose);
        data.append("file", file);
        return this.client.post<ModulesMediaUploadResponse, FormData>("/api/v1/media/assets", data, options);
    }
    /** Categories for. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    categoriesFor(host: string, id: Identifier, options?: RequestOptions) {
        return this.client.get<CategoryAttachmentListResponse>(targetPath("/api/v1/categories", host, id), undefined, options);
    }
    /** Attach category. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    attachCategory(host: string, id: Identifier, data: AttachCategoryInput, options?: RequestOptions<AttachCategoryInput>) {
        return this.client.post<CategoryAttachmentResponse, AttachCategoryInput>(targetPath("/api/v1/categories", host, id), data, options);
    }
    /** Tags for. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    tagsFor(host: string, id: Identifier, options?: RequestOptions) {
        return this.client.get<TagAttachmentListResponse>(targetPath("/api/v1/tags", host, id), undefined, options);
    }
    /** Attach tag. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    attachTag(host: string, id: Identifier, data: AttachTagInput, options?: RequestOptions<AttachTagInput>) {
        return this.client.post<TagAttachmentResponse, AttachTagInput>(targetPath("/api/v1/tags", host, id), data, options);
    }
    /** Content for. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    contentFor(host: string, id: Identifier, options?: RequestOptions) {
        return this.client.get<ContentAttachmentListResponse>(targetPath("/api/v1/contents", host, id), undefined, options);
    }
    /** Seo for. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    seoFor(host: string, id: Identifier, options?: RequestOptions) {
        return this.client.get<SeoAttachmentListResponse>(targetPath("/api/v1/seo-contents", host, id), undefined, options);
    }
    /** Audit. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    audit(host: string, id: Identifier, options?: RequestOptions) {
        return this.client.get<AuditLogListResponse>(targetPath("/api/v1/audit-logs", host, id), undefined, options);
    }
    /** Stock movements. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    stockMovements(params?: O.StockMovementListStockMovementsGetQuery, options?: RequestOptions) {
        return this.client.get<StockMovementListResponse>("/api/v1/inventory/stock-movements", params, options);
    }
    /** Auth self. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    authSelf(options?: RequestOptions) {
        return this.client.get<ModulesAuthSelf>("/api/v1/auth/self", undefined, options);
    }
    /** Route contracts. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    routeContracts(options?: RequestOptions) {
        return this.client.get<ModulesPublicRoutesResponse>("/api/v1/public/routes", undefined, options);
    }
    /** Settings. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    settings(options?: RequestOptions) {
        return this.client.get<ModulesSettings>("/api/v1/manage/settings", undefined, options);
    }
    /** Update settings. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    updateSettings(etag: string, data: UpdateModulesSettingsInput, options?: RequestOptions<UpdateModulesSettingsInput>) {
        return this.client.put<ModulesSettings, UpdateModulesSettingsInput>("/api/v1/manage/settings", data, {
            ...options,
            headers: { ...options?.headers, "If-Match": etag },
        });
    }
    /**
     * Loads one published document by its canonical slug or retained legacy slug.
     * The service returns sanitized HTML safe for public rendering and preserves
     * the complete Axios response, including ETag and request metadata.
     */
    /** Public content. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    publicContent(kind: string, locale: string, slug: string, options?: RequestOptions) {
        return this.client.get<ContentDocument>(`/api/v1/public/content/${encodeURIComponent(kind)}/${encodeURIComponent(locale)}/${encodeURIComponent(slug)}`, undefined, options);
    }
    /** Lists published content. Public-role content:read access is sufficient. */
    /** Public content list. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    publicContentList(kind: string, locale: string, params?: PublicContentQuery, options?: RequestOptions) {
        return this.client.get<PublicContentListResponse>(`/api/v1/public/content/${encodeURIComponent(kind)}/${encodeURIComponent(locale)}`, params, options);
    }
    /** Lists active public category nodes for a locale and scope. */
    /** Public content categories. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    publicContentCategories(scope: "post" | "product", locale: string, options?: RequestOptions) {
        return this.client.get<PublicContentCategory[]>(`/api/v1/public/categories/${encodeURIComponent(scope)}/${encodeURIComponent(locale)}`, undefined, options);
    }
    /**
     * Returns relevance-ranked autocomplete suggestions from published posts,
     * active products, or both. This public endpoint accepts two or more query
     * characters for nonempty results, clamps the result limit to 20, and supports cancellation.
     */
    /** Autocomplete. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    autocomplete(params: AutocompleteQuery, options?: RequestOptions) {
        return this.client.get<AutocompleteResponse>("/api/v1/public/search/autocomplete", params, options);
    }
    /** Replay-safe category import for trusted operators with content:write. */
    /** Import content category. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    importContentCategory(id: Identifier, data: ImportContentCategoryInput, options?: RequestOptions<ImportContentCategoryInput>) {
        return this.client.put<PublicContentCategory, ImportContentCategoryInput>(`/api/v1/manage/import/categories/${encodeURIComponent(id)}`, data, options);
    }
    /** Replay-safe document import; published input additionally requires content:publish. */
    /** Import content document. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    importContentDocument(id: Identifier, data: ImportContentDocumentInput, options?: RequestOptions<ImportContentDocumentInput>) {
        return this.client.put<ContentDocument, ImportContentDocumentInput>(`/api/v1/manage/import/content/${encodeURIComponent(id)}`, data, options);
    }
    /** Content documents. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    contentDocuments(params?: ContentDocumentQuery, options?: RequestOptions) {
        return this.client.get<ContentDocument[]>("/api/v1/manage/content", params, options);
    }
    /** Metadata only. Requires modules:content:list_drafts, independent of draft detail access. */
    editorialIndex(params?: EditorialQuery, options?: RequestOptions) {
        return this.client.get<EditorialIndex>("/api/v1/manage/content-index", params, options);
    }
    /** Metadata only. Requires modules:blog:list. Fetch bodies separately with managedBlogPost. */
    blogIndex(query: BlogIndexQuery = {}, options?: RequestOptions) {
        const { include_documents, collection, kind, locale, status, search, page, page_size, mine, unresolved } = query;
        if (page_size != null && (!Number.isInteger(page_size) || page_size < 1 || page_size > 100)) throw new RangeError("Invalid blog page size");
        return this.client.get<BlogIndex>("/api/v1/manage/blog-index",
            { include_documents, collection, kind, locale, status, search, page, page_size, mine, unresolved }, options);
    }
    /** Requires modules:blog:read_private, separately from listing and public feed access. */
    managedBlogPost(id: Identifier, options?: RequestOptions) {
        return this.client.get<ManagedBlogPost>("/api/v1/manage/blog-posts/" + encodeURIComponent(id), undefined, options);
    }
    /** Toggle an unconnected article after reviewing its current tag. */
    setBlogVisibility(id: Identifier, tag: string, active: boolean, options?: RequestOptions<{active:boolean}>) {
        return this.client.patch<ManagedBlogPost, {active:boolean}>("/api/v1/manage/blog-posts/" + encodeURIComponent(id) + "/visibility", { active },
            { ...options, headers: { ...options?.headers, "If-Match": tag } });
    }
    /** Soft-delete an unconnected article with a current ETag. */
    removeBlogPost(id: Identifier, tag: string, options?: RequestOptions) {
        return this.client.delete<{id:string;deleted:true}>("/api/v1/manage/blog-posts/" + encodeURIComponent(id),
            { ...options, headers: { ...options?.headers, "If-Match": tag } });
    }
    /** Start revision management without changing the existing public article. */
    startBlogDraft(id: Identifier, tag: string, route: BlogDraftRoute, options?: RequestOptions<BlogDraftRoute>) {
        return this.client.post<ContentDocument, BlogDraftRoute>("/api/v1/manage/blog-posts/" + encodeURIComponent(id) + "/draft",
            { slug: route.slug, locale: route.locale }, { ...options, headers: { ...options?.headers, "If-Match": tag } });
    }
    /** Publish an unlinked post in both the blog feed and editorial site in one transaction. */
    publishBlogDocument(id: Identifier, tag: string, options?: RequestOptions) {
        return this.client.post<ContentDocument, undefined>("/api/v1/manage/content/" + encodeURIComponent(id) + "/publish-blog", undefined,
            { ...options, headers: { ...options?.headers, "If-Match": tag } });
    }
    /** Archive an offline editorial copy, keep its history and return the blog to direct editing. */
    detachBlogDocument(id: Identifier, tag: string, options?: RequestOptions) {
        return this.client.post<ContentDocument, undefined>("/api/v1/manage/content/" + encodeURIComponent(id) + "/detach-blog", undefined,
            { ...options, headers: { ...options?.headers, "If-Match": tag } });
    }
    /** List private review threads for one document. Requires modules:content:read_draft. */
    reviewNotes(id: Identifier, offset = 0, options?: RequestOptions) {
        return this.client.get<ReviewNote[]>("/api/v1/manage/content/" + encodeURIComponent(id) + "/notes", { offset }, options);
    }
    /** Attach a note to the reviewed revision. Reuse request_id only when retrying the same note. */
    addReviewNote(id: Identifier, input: ReviewNoteInput, options?: RequestOptions<ReviewNoteInput>) {
        return this.client.post<ReviewNote, ReviewNoteInput>("/api/v1/manage/content/" + encodeURIComponent(id) + "/notes", input, options);
    }
    /** Resolve or reopen a thread with modules:content:review and draft detail access. */
    resolveReviewNote(id: Identifier, note: Identifier, resolved: boolean, options?: RequestOptions<{ resolved: boolean }>) {
        return this.client.patch<ReviewNote, { resolved: boolean }>("/api/v1/manage/content/" + encodeURIComponent(id) + "/notes/" + encodeURIComponent(note), { resolved }, options);
    }
    /** Move a draft into review, or send a reviewed revision back to its authors. */
    setContentReview(id: Identifier, etag: string, review: boolean, options?: RequestOptions<{ review: boolean }>) {
        return this.client.post<ContentDocument, { review: boolean }>("/api/v1/manage/content/" + encodeURIComponent(id) + "/review", { review }, {
            ...options, headers: { ...options?.headers, "If-Match": etag },
        });
    }
    /** Remove the live version while preserving draft and revision history. Requires modules:content:publish. */
    withdrawContent(id: Identifier, etag: string, options?: RequestOptions) {
        return this.client.post<ContentDocument, undefined>("/api/v1/manage/content/" + encodeURIComponent(id) + "/withdraw", undefined, {
            ...options, headers: { ...options?.headers, "If-Match": etag },
        });
    }
    /** Create content document. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    createContentDocument(data: WriteContentDocumentInput, options?: RequestOptions<WriteContentDocumentInput>) {
        return this.client.post<ContentDocument, WriteContentDocumentInput>("/api/v1/manage/content", data, options);
    }
    /** Content document. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    contentDocument(id: Identifier, options?: RequestOptions) {
        return this.client.get<ContentDocument>(`/api/v1/manage/content/${encodeURIComponent(id)}`, undefined, options);
    }
    /** Update content document. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    updateContentDocument(id: Identifier, etag: string, data: WriteContentDocumentInput, options?: RequestOptions<WriteContentDocumentInput>) {
        return this.client.put<ContentDocument, WriteContentDocumentInput>(`/api/v1/manage/content/${encodeURIComponent(id)}`, data, {
            ...options,
            headers: { ...options?.headers, "If-Match": etag },
        });
    }
    /** Content revisions. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    /** Private revision summaries in descending order. Fetch bodies on demand with contentRevision. */
    editorialHistory(id: Identifier, query: EditorialHistoryQuery = {}, options?: RequestOptions) {
        const {before,limit} = query;
        if (before != null && (!Number.isSafeInteger(before) || before < 1 || before > 2147483647)) throw new RangeError("Invalid history cursor");
        if (limit != null && (!Number.isSafeInteger(limit) || limit < 1 || limit > 50)) throw new RangeError("Invalid history limit");
        return this.client.get<EditorialHistory>("/api/v1/manage/content/" + encodeURIComponent(id) + "/history", { before,limit }, options);
    }

    contentRevision(id: Identifier, revision: number, options?: RequestOptions) {
        if (!Number.isSafeInteger(revision) || revision < 1 || revision > 2147483647) throw new RangeError("Invalid revision");
        return this.client.get<ContentRevision>("/api/v1/manage/content/" + encodeURIComponent(id) + "/revisions/" + revision, undefined, options);
    }

    contentRevisions(id: Identifier, options?: RequestOptions) {
        return this.client.get<ContentRevision[]>(`/api/v1/manage/content/${encodeURIComponent(id)}/revisions`, undefined, options);
    }
    /** Restore content revision. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    restoreContentRevision(id: Identifier, revision: number, etag: string, options?: RequestOptions) {
        return this.client.post<ContentDocument, undefined>(`/api/v1/manage/content/${encodeURIComponent(id)}/revisions/${revision}/restore`, undefined, {
            ...options,
            headers: { ...options?.headers, "If-Match": etag },
        });
    }
    /** Publish content. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    publishContent(id: Identifier, etag: string, options?: RequestOptions) {
        return this.client.post<ContentDocument, undefined>(`/api/v1/manage/content/${encodeURIComponent(id)}/publish`, undefined, {
            ...options,
            headers: { ...options?.headers, "If-Match": etag },
        });
    }
    /** Agent proposals. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    agentProposals(options?: RequestOptions) {
        return this.client.get<AgentProposal[]>("/api/v1/manage/agents/proposals", undefined, options);
    }
    /** Agent proposal. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    agentProposal(id: Identifier, options?: RequestOptions) {
        return this.client.get<AgentProposal>(`/api/v1/manage/agents/proposals/${encodeURIComponent(id)}`, undefined, options);
    }
    /** Approve agent proposal. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    approveAgentProposal(id: Identifier, options?: RequestOptions) {
        return this.client.post<AgentProposal, undefined>(`/api/v1/manage/agents/proposals/${encodeURIComponent(id)}/approve`, undefined, options);
    }
    /** Reject agent proposal. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    rejectAgentProposal(id: Identifier, options?: RequestOptions) {
        return this.client.post<AgentProposal, undefined>(`/api/v1/manage/agents/proposals/${encodeURIComponent(id)}/reject`, undefined, options);
    }
    /** Run agent. Parameters follow the named wire models; preserves Axios status, headers and cancellation. Uses configured Bearer/cookie authorization; see the matching operations method for permission and validation errors. */
    runAgent(data: RunModulesAgentInput, idempotencyKey: string, options?: RequestOptions<RunModulesAgentInput>) {
        return this.client.post<string, RunModulesAgentInput>("/api/v1/manage/agents/runs", data, {
            ...options,
            headers: { ...options?.headers, "Idempotency-Key": idempotencyKey },
            responseType: "text",
        });
    }
}
export * from "@faiber/sdk-core";
export * from "./types.js";
export * from "./operations.js";
export * from "./operations.types.js";

export * from "./contracts.types.js";

export * from "./site.js";

export * from "./search-appearance.js";
export * from "./reports.js";
