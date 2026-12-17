// clients/typescript/src/runtime.ts
var BASE_PATH = "https://api.booking.aladdinpop.com/v1".replace(/\/+$/, "");
var Configuration = class {
  constructor(configuration = {}) {
    this.configuration = configuration;
  }
  set config(configuration) {
    this.configuration = configuration;
  }
  get basePath() {
    return this.configuration.basePath != null ? this.configuration.basePath : BASE_PATH;
  }
  get fetchApi() {
    return this.configuration.fetchApi;
  }
  get middleware() {
    return this.configuration.middleware || [];
  }
  get queryParamsStringify() {
    return this.configuration.queryParamsStringify || querystring;
  }
  get username() {
    return this.configuration.username;
  }
  get password() {
    return this.configuration.password;
  }
  get apiKey() {
    const apiKey = this.configuration.apiKey;
    if (apiKey) {
      return typeof apiKey === "function" ? apiKey : () => apiKey;
    }
    return void 0;
  }
  get accessToken() {
    const accessToken = this.configuration.accessToken;
    if (accessToken) {
      return typeof accessToken === "function" ? accessToken : async () => accessToken;
    }
    return void 0;
  }
  get headers() {
    return this.configuration.headers;
  }
  get credentials() {
    return this.configuration.credentials;
  }
};
var DefaultConfig = new Configuration();
var BaseAPI = class _BaseAPI {
  constructor(configuration = DefaultConfig) {
    this.configuration = configuration;
    this.fetchApi = async (url, init) => {
      let fetchParams = { url, init };
      for (const middleware of this.middleware) {
        if (middleware.pre) {
          fetchParams = await middleware.pre({
            fetch: this.fetchApi,
            ...fetchParams
          }) || fetchParams;
        }
      }
      let response = void 0;
      try {
        response = await (this.configuration.fetchApi || fetch)(fetchParams.url, fetchParams.init);
      } catch (e) {
        for (const middleware of this.middleware) {
          if (middleware.onError) {
            response = await middleware.onError({
              fetch: this.fetchApi,
              url: fetchParams.url,
              init: fetchParams.init,
              error: e,
              response: response ? response.clone() : void 0
            }) || response;
          }
        }
        if (response === void 0) {
          if (e instanceof Error) {
            throw new FetchError(e, "The request failed and the interceptors did not return an alternative response");
          } else {
            throw e;
          }
        }
      }
      for (const middleware of this.middleware) {
        if (middleware.post) {
          response = await middleware.post({
            fetch: this.fetchApi,
            url: fetchParams.url,
            init: fetchParams.init,
            response: response.clone()
          }) || response;
        }
      }
      return response;
    };
    this.middleware = configuration.middleware;
  }
  static {
    this.jsonRegex = /^(:?application\/json|[^;/ \t]+\/[^;/ \t]+[+]json)[ \t]*(:?;.*)?$/i;
  }
  withMiddleware(...middlewares) {
    const next = this.clone();
    next.middleware = next.middleware.concat(...middlewares);
    return next;
  }
  withPreMiddleware(...preMiddlewares) {
    const middlewares = preMiddlewares.map((pre) => ({ pre }));
    return this.withMiddleware(...middlewares);
  }
  withPostMiddleware(...postMiddlewares) {
    const middlewares = postMiddlewares.map((post) => ({ post }));
    return this.withMiddleware(...middlewares);
  }
  /**
   * Check if the given MIME is a JSON MIME.
   * JSON MIME examples:
   *   application/json
   *   application/json; charset=UTF8
   *   APPLICATION/JSON
   *   application/vnd.company+json
   * @param mime - MIME (Multipurpose Internet Mail Extensions)
   * @return True if the given MIME is JSON, false otherwise.
   */
  isJsonMime(mime) {
    if (!mime) {
      return false;
    }
    return _BaseAPI.jsonRegex.test(mime);
  }
  async request(context, initOverrides) {
    const { url, init } = await this.createFetchParams(context, initOverrides);
    const response = await this.fetchApi(url, init);
    if (response && (response.status >= 200 && response.status < 300)) {
      return response;
    }
    throw new ResponseError(response, "Response returned an error code");
  }
  async createFetchParams(context, initOverrides) {
    let url = this.configuration.basePath + context.path;
    if (context.query !== void 0 && Object.keys(context.query).length !== 0) {
      url += "?" + this.configuration.queryParamsStringify(context.query);
    }
    const headers = Object.assign({}, this.configuration.headers, context.headers);
    Object.keys(headers).forEach((key) => headers[key] === void 0 ? delete headers[key] : {});
    const initOverrideFn = typeof initOverrides === "function" ? initOverrides : async () => initOverrides;
    const initParams = {
      method: context.method,
      headers,
      body: context.body,
      credentials: this.configuration.credentials
    };
    const overriddenInit = {
      ...initParams,
      ...await initOverrideFn({
        init: initParams,
        context
      })
    };
    let body;
    if (isFormData(overriddenInit.body) || overriddenInit.body instanceof URLSearchParams || isBlob(overriddenInit.body)) {
      body = overriddenInit.body;
    } else if (this.isJsonMime(headers["Content-Type"])) {
      body = JSON.stringify(overriddenInit.body);
    } else {
      body = overriddenInit.body;
    }
    const init = {
      ...overriddenInit,
      body
    };
    return { url, init };
  }
  /**
   * Create a shallow clone of `this` by constructing a new instance
   * and then shallow cloning data members.
   */
  clone() {
    const constructor = this.constructor;
    const next = new constructor(this.configuration);
    next.middleware = this.middleware.slice();
    return next;
  }
};
function isBlob(value) {
  return typeof Blob !== "undefined" && value instanceof Blob;
}
function isFormData(value) {
  return typeof FormData !== "undefined" && value instanceof FormData;
}
var ResponseError = class extends Error {
  constructor(response, msg) {
    super(msg);
    this.response = response;
    this.name = "ResponseError";
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    }
  }
};
var FetchError = class extends Error {
  constructor(cause, msg) {
    super(msg);
    this.cause = cause;
    this.name = "FetchError";
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    }
  }
};
var RequiredError = class extends Error {
  constructor(field, msg) {
    super(msg);
    this.field = field;
    this.name = "RequiredError";
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    }
  }
};
var COLLECTION_FORMATS = {
  csv: ",",
  ssv: " ",
  tsv: "	",
  pipes: "|"
};
function querystring(params, prefix = "") {
  return Object.keys(params).map((key) => querystringSingleKey(key, params[key], prefix)).filter((part) => part.length > 0).join("&");
}
function querystringSingleKey(key, value, keyPrefix = "") {
  const fullKey = keyPrefix + (keyPrefix.length ? `[${key}]` : key);
  if (value instanceof Array) {
    const multiValue = value.map((singleValue) => encodeURIComponent(String(singleValue))).join(`&${encodeURIComponent(fullKey)}=`);
    return `${encodeURIComponent(fullKey)}=${multiValue}`;
  }
  if (value instanceof Set) {
    const valueAsArray = Array.from(value);
    return querystringSingleKey(key, valueAsArray, keyPrefix);
  }
  if (value instanceof Date) {
    return `${encodeURIComponent(fullKey)}=${encodeURIComponent(serializeDateTime(value))}`;
  }
  if (value instanceof Object) {
    return querystring(value, fullKey);
  }
  return `${encodeURIComponent(fullKey)}=${encodeURIComponent(String(value))}`;
}
function exists(json, key) {
  const value = json[key];
  return value !== null && value !== void 0;
}
function serializeDateTime(value) {
  return value.toISOString();
}
function serializeDate(value) {
  if (isNaN(value.getTime())) {
    throw new RangeError("Invalid time value");
  }
  const year = ("000" + value.getFullYear()).slice(-4);
  const month = ("0" + (value.getMonth() + 1)).slice(-2);
  const day = ("0" + value.getDate()).slice(-2);
  return `${year}-${month}-${day}`;
}
function parseDate(value) {
  if (value instanceof Date) {
    return value;
  }
  const fullDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  if (fullDate) {
    const year = Number(fullDate[1]);
    const month = Number(fullDate[2]) - 1;
    const day = Number(fullDate[3]);
    const date = /* @__PURE__ */ new Date(0);
    date.setFullYear(year, month, day);
    date.setHours(0, 0, 0, 0);
    if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
      return /* @__PURE__ */ new Date(NaN);
    }
    return date;
  }
  return new Date(value);
}
function parseDateTime(value) {
  return new Date(value);
}
function mapValues(data, fn) {
  const result = {};
  for (const key of Object.keys(data)) {
    result[key] = fn(data[key]);
  }
  return result;
}
function anyToJSON(value) {
  return value;
}
function canConsumeForm(consumes) {
  for (const consume of consumes) {
    if (consume.contentType?.startsWith("multipart/form-data") == true) {
      return true;
    }
  }
  return false;
}
var JSONApiResponse = class {
  constructor(raw, transformer = (jsonValue) => jsonValue) {
    this.raw = raw;
    this.transformer = transformer;
  }
  async value() {
    return this.transformer(await this.raw.json());
  }
};
var VoidApiResponse = class {
  constructor(raw) {
    this.raw = raw;
  }
  async value() {
    return void 0;
  }
};
var BlobApiResponse = class {
  constructor(raw) {
    this.raw = raw;
  }
  /**
   * The body named after the Content-Disposition header, so that a download keeps the name the
   * server gave it. A File is built from a native Blob; the Blob itself is named where there is no
   * global File (Node.js before 20), where File cannot be constructed, or where the Blob is not the
   * native one, as returned by an injected fetch implementation such as node-fetch, which a File
   * would stringify instead of wrapping.
   */
  async value() {
    const blob = await this.raw.blob();
    const name = parseContentDispositionFilename(this.raw.headers) ?? "";
    if (typeof File !== "undefined" && blob instanceof Blob) {
      try {
        return new File([blob], name, { type: blob.type });
      } catch {
      }
    }
    return Object.assign(blob, { name });
  }
};
function parseContentDispositionFilename(headers) {
  const params = parseHeaderParameters(headers.get("Content-Disposition") ?? "");
  return basename(decodeExtValue(params.get("filename*"))) ?? basename(params.get("filename"));
}
function decodeExtValue(value) {
  const match = value === void 0 ? null : /^utf-8'[^']*'(.*)$/i.exec(value);
  try {
    return match?.[1] !== void 0 ? decodeURIComponent(match[1]) : void 0;
  } catch {
    return void 0;
  }
}
function parseHeaderParameters(value) {
  const params = /* @__PURE__ */ new Map();
  const parameter = /(?:^|;)\s*([^=;]+?)\s*=\s*(?:"((?:[^"\\]|\\.)*)"?|([^;]*))/g;
  let match;
  while ((match = parameter.exec(value)) !== null) {
    const name = (match[1] ?? "").toLowerCase();
    if (!params.has(name)) {
      params.set(name, match[2] !== void 0 ? match[2].replace(/\\(.)/g, "$1") : (match[3] ?? "").trim());
    }
  }
  return params;
}
function basename(name) {
  const base = name?.split(/[\\/]/).pop();
  return !base || base === "." || base === ".." ? void 0 : base;
}
var TextApiResponse = class {
  constructor(raw) {
    this.raw = raw;
  }
  async value() {
    return await this.raw.text();
  }
};

// clients/typescript/src/models/ClinicMembership.ts
var ClinicMembershipRoleEnum = {
  Practitioner: "practitioner",
  Dentist: "dentist",
  Receptionist: "receptionist",
  Patient: "patient"
};
function instanceOfClinicMembership(value) {
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("slug" in value) || value["slug"] === void 0) return false;
  if (!("timezone" in value) || value["timezone"] === void 0) return false;
  if (!("role" in value) || value["role"] === void 0) return false;
  if (!("isOwner" in value) || value["isOwner"] === void 0) return false;
  return true;
}
function ClinicMembershipFromJSON(json) {
  return ClinicMembershipFromJSONTyped(json, false);
}
function ClinicMembershipFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicId": json["clinicId"],
    "name": json["name"],
    "slug": json["slug"],
    "timezone": json["timezone"],
    "role": json["role"],
    "isOwner": json["isOwner"]
  };
}
function ClinicMembershipToJSON(json) {
  return ClinicMembershipToJSONTyped(json, false);
}
function ClinicMembershipToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicId": value["clinicId"],
    "name": value["name"],
    "slug": value["slug"],
    "timezone": value["timezone"],
    "role": value["role"],
    "isOwner": value["isOwner"]
  };
}

// clients/typescript/src/models/User.ts
var UserLanguageEnum = {
  En: "en",
  Ar: "ar"
};
function instanceOfUser(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("email" in value) || value["email"] === void 0) return false;
  if (!("phone" in value) || value["phone"] === void 0) return false;
  if (!("language" in value) || value["language"] === void 0) return false;
  return true;
}
function UserFromJSON(json) {
  return UserFromJSONTyped(json, false);
}
function UserFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "name": json["name"],
    "email": json["email"],
    "phone": json["phone"],
    "language": json["language"]
  };
}
function UserToJSON(json) {
  return UserToJSONTyped(json, false);
}
function UserToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "name": value["name"],
    "email": value["email"],
    "phone": value["phone"],
    "language": value["language"]
  };
}

// clients/typescript/src/models/Account.ts
function instanceOfAccount(value) {
  if (!("user" in value) || value["user"] === void 0) return false;
  if (!("clinics" in value) || value["clinics"] === void 0) return false;
  return true;
}
function AccountFromJSON(json) {
  return AccountFromJSONTyped(json, false);
}
function AccountFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "user": UserFromJSON(json["user"]),
    "clinics": json["clinics"].map(ClinicMembershipFromJSON)
  };
}
function AccountToJSON(json) {
  return AccountToJSONTyped(json, false);
}
function AccountToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "user": UserToJSON(value["user"]),
    "clinics": value["clinics"].map(ClinicMembershipToJSON)
  };
}

// clients/typescript/src/models/ProfileUpdate.ts
var ProfileUpdateLanguageEnum = {
  En: "en",
  Ar: "ar"
};
function instanceOfProfileUpdate(value) {
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("phone" in value) || value["phone"] === void 0) return false;
  if (!("language" in value) || value["language"] === void 0) return false;
  return true;
}
function ProfileUpdateFromJSON(json) {
  return ProfileUpdateFromJSONTyped(json, false);
}
function ProfileUpdateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "name": json["name"],
    "phone": json["phone"],
    "language": json["language"]
  };
}
function ProfileUpdateToJSON(json) {
  return ProfileUpdateToJSONTyped(json, false);
}
function ProfileUpdateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "name": value["name"],
    "phone": value["phone"],
    "language": value["language"]
  };
}

// clients/typescript/src/apis/AccountApi.ts
var AccountApi = class extends BaseAPI {
  /**
   * Creates request options for createSession without sending the request
   */
  async createSessionRequestOpts() {
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/session`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Idempotently register a verified Firebase identity. No password is sent to this API. Existing accounts are returned without changing clinic roles.
   */
  async createSessionRaw(initOverrides) {
    const requestOptions = await this.createSessionRequestOpts();
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => AccountFromJSON(jsonValue));
  }
  /**
   * Idempotently register a verified Firebase identity. No password is sent to this API. Existing accounts are returned without changing clinic roles.
   */
  async createSession(initOverrides) {
    const response = await this.createSessionRaw(initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getAccount without sending the request
   */
  async getAccountRequestOpts() {
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   */
  async getAccountRaw(initOverrides) {
    const requestOptions = await this.getAccountRequestOpts();
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => AccountFromJSON(jsonValue));
  }
  /**
   */
  async getAccount(initOverrides) {
    const response = await this.getAccountRaw(initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for updateProfile without sending the request
   */
  async updateProfileRequestOpts(requestParameters) {
    if (requestParameters["profileUpdate"] == null) {
      throw new RequiredError(
        "profileUpdate",
        'Required parameter "profileUpdate" was null or undefined when calling updateProfile().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me`;
    return {
      path: urlPath,
      method: "PATCH",
      headers: headerParameters,
      query: queryParameters,
      body: ProfileUpdateToJSON(requestParameters["profileUpdate"])
    };
  }
  /**
   */
  async updateProfileRaw(requestParameters, initOverrides) {
    const requestOptions = await this.updateProfileRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => UserFromJSON(jsonValue));
  }
  /**
   */
  async updateProfile(requestParameters, initOverrides) {
    const response = await this.updateProfileRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/EventsAccepted.ts
function instanceOfEventsAccepted(value) {
  if (!("accepted" in value) || value["accepted"] === void 0) return false;
  return true;
}
function EventsAcceptedFromJSON(json) {
  return EventsAcceptedFromJSONTyped(json, false);
}
function EventsAcceptedFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "accepted": json["accepted"]
  };
}
function EventsAcceptedToJSON(json) {
  return EventsAcceptedToJSONTyped(json, false);
}
function EventsAcceptedToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "accepted": value["accepted"]
  };
}

// clients/typescript/src/models/UsageEvent.ts
var UsageEventEventEnum = {
  ScreenView: "screen_view",
  ActionAttempt: "action_attempt",
  ActionSuccess: "action_success",
  ActionFailure: "action_failure",
  FlowAbandon: "flow_abandon",
  LoadComplete: "load_complete",
  AppError: "app_error",
  Download: "download",
  Install: "install",
  VideoConnection: "video_connection",
  TutorialStart: "tutorial_start",
  TutorialStep: "tutorial_step",
  TutorialSkip: "tutorial_skip",
  TutorialComplete: "tutorial_complete"
};
var UsageEventScreenEnum = {
  Marketing: "marketing",
  Signin: "signin",
  Signup: "signup",
  Verification: "verification",
  Recovery: "recovery",
  Profile: "profile",
  ClinicSetup: "clinic_setup",
  StaffInvite: "staff_invite",
  Clinic: "clinic",
  Booking: "booking",
  Queue: "queue",
  Appointment: "appointment",
  Video: "video",
  Downloads: "downloads",
  ClinicDirectory: "clinic_directory",
  ClinicPublication: "clinic_publication",
  StaffTeam: "staff_team",
  StaffJoin: "staff_join",
  App: "app",
  ClinicAvailability: "clinic_availability",
  PlatformAdmin: "platform_admin",
  Notifications: "notifications",
  ClinicianIntegrations: "clinician_integrations",
  PushSettings: "push_settings"
};
var UsageEventOutcomeEnum = {
  None: "none",
  Success: "success",
  Cancelled: "cancelled",
  Network: "network",
  Timeout: "timeout",
  Validation: "validation",
  Permission: "permission",
  Unavailable: "unavailable",
  Conflict: "conflict",
  VerificationRequired: "verification_required",
  Unknown: "unknown"
};
var UsageEventPlatformEnum = {
  Web: "web",
  Android: "android",
  Ios: "ios"
};
var UsageEventDeviceEnum = {
  Mobile: "mobile",
  Tablet: "tablet",
  Desktop: "desktop"
};
var UsageEventLanguageEnum = {
  En: "en",
  Ar: "ar"
};
var UsageEventModeEnum = {
  Browser: "browser",
  Pwa: "pwa",
  Native: "native"
};
var UsageEventActionEnum = {
  SignInGoogle: "sign_in_google",
  SignInEmail: "sign_in_email",
  Signup: "signup",
  ResetPassword: "reset_password",
  VerifyEmail: "verify_email",
  SaveProfile: "save_profile",
  ChangeEmail: "change_email",
  DeleteAccount: "delete_account",
  CreateClinic: "create_clinic",
  EditClinic: "edit_clinic",
  DeleteClinic: "delete_clinic",
  InviteStaff: "invite_staff",
  AcceptInvite: "accept_invite",
  JoinClinic: "join_clinic",
  SelectClinic: "select_clinic",
  BookAppointment: "book_appointment",
  RequestArrival: "request_arrival",
  ConfirmArrival: "confirm_arrival",
  StartConsultation: "start_consultation",
  CompleteConsultation: "complete_consultation",
  CancelAppointment: "cancel_appointment",
  RequestVideo: "request_video",
  AdmitVideo: "admit_video",
  JoinVideo: "join_video",
  LeaveVideo: "leave_video",
  MuteMicrophone: "mute_microphone",
  UnmuteMicrophone: "unmute_microphone",
  PauseCamera: "pause_camera",
  ResumeCamera: "resume_camera",
  SwitchLanguage: "switch_language",
  DownloadAndroid: "download_android",
  InstallPwa: "install_pwa",
  Tutorial: "tutorial",
  BrowseClinics: "browse_clinics",
  FilterClinics: "filter_clinics",
  ViewClinic: "view_clinic",
  LoadMoreClinics: "load_more_clinics",
  PublishClinic: "publish_clinic",
  WithdrawClinic: "withdraw_clinic",
  SavePrivateProfile: "save_private_profile",
  RevokeInvite: "revoke_invite",
  RemoveStaff: "remove_staff",
  ReviewInvite: "review_invite",
  SignOut: "sign_out",
  CheckVerification: "check_verification",
  BrowseSlots: "browse_slots",
  CreateSlot: "create_slot",
  CancelSlot: "cancel_slot",
  ViewPlatform: "view_platform",
  BrowsePlatformClinics: "browse_platform_clinics",
  ModerateClinic: "moderate_clinic",
  ViewPlatformAudit: "view_platform_audit",
  ViewQueue: "view_queue",
  RefreshQueue: "refresh_queue",
  ViewNotifications: "view_notifications",
  RefreshNotifications: "refresh_notifications",
  ReadNotification: "read_notification",
  OpenNotification: "open_notification",
  ViewCalendly: "view_calendly",
  ConnectCalendly: "connect_calendly",
  CompleteCalendly: "complete_calendly",
  DisconnectCalendly: "disconnect_calendly",
  ViewPushSettings: "view_push_settings",
  EnablePush: "enable_push",
  DisablePush: "disable_push",
  TestPush: "test_push"
};
var UsageEventCampaignEnum = {
  MvpLaunch: "mvp_launch",
  ScheduledVideo: "scheduled_video",
  Notifications: "notifications",
  Calendly: "calendly",
  OnDemand: "on_demand"
};
function instanceOfUsageEvent(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("session" in value) || value["session"] === void 0) return false;
  if (!("event" in value) || value["event"] === void 0) return false;
  if (!("screen" in value) || value["screen"] === void 0) return false;
  if (!("outcome" in value) || value["outcome"] === void 0) return false;
  if (!("duration" in value) || value["duration"] === void 0) return false;
  if (!("platform" in value) || value["platform"] === void 0) return false;
  if (!("device" in value) || value["device"] === void 0) return false;
  if (!("language" in value) || value["language"] === void 0) return false;
  if (!("mode" in value) || value["mode"] === void 0) return false;
  return true;
}
function UsageEventFromJSON(json) {
  return UsageEventFromJSONTyped(json, false);
}
function UsageEventFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "session": json["session"],
    "event": json["event"],
    "screen": json["screen"],
    "outcome": json["outcome"],
    "duration": json["duration"],
    "platform": json["platform"],
    "device": json["device"],
    "language": json["language"],
    "mode": json["mode"],
    "action": json["action"] == null ? void 0 : json["action"],
    "step": json["step"] == null ? void 0 : json["step"],
    "campaign": json["campaign"] == null ? void 0 : json["campaign"]
  };
}
function UsageEventToJSON(json) {
  return UsageEventToJSONTyped(json, false);
}
function UsageEventToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "session": value["session"],
    "event": value["event"],
    "screen": value["screen"],
    "outcome": value["outcome"],
    "duration": value["duration"],
    "platform": value["platform"],
    "device": value["device"],
    "language": value["language"],
    "mode": value["mode"],
    "action": value["action"],
    "step": value["step"],
    "campaign": value["campaign"]
  };
}

// clients/typescript/src/models/UsageBatch.ts
function instanceOfUsageBatch(value) {
  if (!("events" in value) || value["events"] === void 0) return false;
  return true;
}
function UsageBatchFromJSON(json) {
  return UsageBatchFromJSONTyped(json, false);
}
function UsageBatchFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "events": json["events"].map(UsageEventFromJSON)
  };
}
function UsageBatchToJSON(json) {
  return UsageBatchToJSONTyped(json, false);
}
function UsageBatchToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "events": value["events"].map(UsageEventToJSON)
  };
}

// clients/typescript/src/apis/AnalyticsApi.ts
var AnalyticsApi = class extends BaseAPI {
  /**
   * Creates request options for submitEvents without sending the request
   */
  async submitEventsRequestOpts(requestParameters) {
    if (requestParameters["usageBatch"] == null) {
      throw new RequiredError(
        "usageBatch",
        'Required parameter "usageBatch" was null or undefined when calling submitEvents().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    let urlPath = `/events`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: UsageBatchToJSON(requestParameters["usageBatch"])
    };
  }
  /**
   * Send a bounded categorical batch. No personal or clinical content is accepted. Clients honor tracking opt-out before collection. Retries reuse event IDs.
   */
  async submitEventsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.submitEventsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => EventsAcceptedFromJSON(jsonValue));
  }
  /**
   * Send a bounded categorical batch. No personal or clinical content is accepted. Clients honor tracking opt-out before collection. Retries reuse event IDs.
   */
  async submitEvents(requestParameters, initOverrides) {
    const response = await this.submitEventsRaw(requestParameters, initOverrides);
    switch (response.raw.status) {
      case 202:
        return await response.value();
      case 204:
        return null;
      default:
        return await response.value();
    }
  }
};

// clients/typescript/src/models/AppointmentCreate.ts
function instanceOfAppointmentCreate(value) {
  if (!("slotId" in value) || value["slotId"] === void 0) return false;
  if (!("confirmClinicAccess" in value) || value["confirmClinicAccess"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  if (!("patientName" in value) || value["patientName"] === void 0) return false;
  if (!("patientPhone" in value) || value["patientPhone"] === void 0) return false;
  return true;
}
function AppointmentCreateFromJSON(json) {
  return AppointmentCreateFromJSONTyped(json, false);
}
function AppointmentCreateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "slotId": json["slotId"],
    "confirmClinicAccess": json["confirmClinicAccess"],
    "requestId": json["requestId"],
    "patientName": json["patientName"],
    "patientPhone": json["patientPhone"]
  };
}
function AppointmentCreateToJSON(json) {
  return AppointmentCreateToJSONTyped(json, false);
}
function AppointmentCreateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "slotId": value["slotId"],
    "confirmClinicAccess": value["confirmClinicAccess"],
    "requestId": value["requestId"],
    "patientName": value["patientName"],
    "patientPhone": value["patientPhone"]
  };
}

// clients/typescript/src/models/ArrivalRequest.ts
function instanceOfArrivalRequest(value) {
  if (!("confirmPresent" in value) || value["confirmPresent"] === void 0) return false;
  return true;
}
function ArrivalRequestFromJSON(json) {
  return ArrivalRequestFromJSONTyped(json, false);
}
function ArrivalRequestFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmPresent": json["confirmPresent"]
  };
}
function ArrivalRequestToJSON(json) {
  return ArrivalRequestToJSONTyped(json, false);
}
function ArrivalRequestToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmPresent": value["confirmPresent"]
  };
}

// clients/typescript/src/models/AppointmentPractitioner.ts
function instanceOfAppointmentPractitioner(value) {
  if (!("publicName" in value) || value["publicName"] === void 0) return false;
  if (!("publicNameAr" in value) || value["publicNameAr"] === void 0) return false;
  return true;
}
function AppointmentPractitionerFromJSON(json) {
  return AppointmentPractitionerFromJSONTyped(json, false);
}
function AppointmentPractitionerFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "publicName": json["publicName"],
    "publicNameAr": json["publicNameAr"]
  };
}
function AppointmentPractitionerToJSON(json) {
  return AppointmentPractitionerToJSONTyped(json, false);
}
function AppointmentPractitionerToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "publicName": value["publicName"],
    "publicNameAr": value["publicNameAr"]
  };
}

// clients/typescript/src/models/AppointmentClinic.ts
function instanceOfAppointmentClinic(value) {
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("slug" in value) || value["slug"] === void 0) return false;
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("nameAr" in value) || value["nameAr"] === void 0) return false;
  if (!("location" in value) || value["location"] === void 0) return false;
  if (!("locationAr" in value) || value["locationAr"] === void 0) return false;
  if (!("publicPhone" in value) || value["publicPhone"] === void 0) return false;
  if (!("publicEmail" in value) || value["publicEmail"] === void 0) return false;
  if (!("timezone" in value) || value["timezone"] === void 0) return false;
  return true;
}
function AppointmentClinicFromJSON(json) {
  return AppointmentClinicFromJSONTyped(json, false);
}
function AppointmentClinicFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicId": json["clinicId"],
    "slug": json["slug"],
    "name": json["name"],
    "nameAr": json["nameAr"],
    "location": json["location"],
    "locationAr": json["locationAr"],
    "publicPhone": json["publicPhone"],
    "additionalPublicPhones": json["additionalPublicPhones"] == null ? void 0 : new Set(json["additionalPublicPhones"]),
    "publicEmail": json["publicEmail"],
    "timezone": json["timezone"]
  };
}
function AppointmentClinicToJSON(json) {
  return AppointmentClinicToJSONTyped(json, false);
}
function AppointmentClinicToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicId": value["clinicId"],
    "slug": value["slug"],
    "name": value["name"],
    "nameAr": value["nameAr"],
    "location": value["location"],
    "locationAr": value["locationAr"],
    "publicPhone": value["publicPhone"],
    "additionalPublicPhones": value["additionalPublicPhones"] == null ? void 0 : Array.from(value["additionalPublicPhones"]),
    "publicEmail": value["publicEmail"],
    "timezone": value["timezone"]
  };
}

// clients/typescript/src/models/ClinicCancellation.ts
var ClinicCancellationReasonEnum = {
  ClinicRejected: "clinic_rejected",
  SlotReassigned: "slot_reassigned"
};
function instanceOfClinicCancellation(value) {
  if (!("reason" in value) || value["reason"] === void 0) return false;
  if (!("at" in value) || value["at"] === void 0) return false;
  if (!("phoneFollowUpRequired" in value) || value["phoneFollowUpRequired"] === void 0) return false;
  return true;
}
function ClinicCancellationFromJSON(json) {
  return ClinicCancellationFromJSONTyped(json, false);
}
function ClinicCancellationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "reason": json["reason"],
    "at": json["at"],
    "phoneFollowUpRequired": json["phoneFollowUpRequired"]
  };
}
function ClinicCancellationToJSON(json) {
  return ClinicCancellationToJSONTyped(json, false);
}
function ClinicCancellationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "reason": value["reason"],
    "at": value["at"],
    "phoneFollowUpRequired": value["phoneFollowUpRequired"]
  };
}

// clients/typescript/src/models/PatientAppointment.ts
var PatientAppointmentKindEnum = {
  Clinic: "clinic",
  Video: "video"
};
var PatientAppointmentStatusEnum = {
  Scheduled: "scheduled",
  CheckedIn: "checked_in",
  InConsultation: "in_consultation",
  Completed: "completed",
  Cancelled: "cancelled",
  NoShow: "no_show"
};
function instanceOfPatientAppointment(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("slotId" in value) || value["slotId"] === void 0) return false;
  if (!("clinic" in value) || value["clinic"] === void 0) return false;
  if (!("practitioner" in value) || value["practitioner"] === void 0) return false;
  if (!("startsAt" in value) || value["startsAt"] === void 0) return false;
  if (!("endsAt" in value) || value["endsAt"] === void 0) return false;
  if (!("kind" in value) || value["kind"] === void 0) return false;
  if (!("status" in value) || value["status"] === void 0) return false;
  if (!("practitionerAvailable" in value) || value["practitionerAvailable"] === void 0) return false;
  return true;
}
function PatientAppointmentFromJSON(json) {
  return PatientAppointmentFromJSONTyped(json, false);
}
function PatientAppointmentFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "slotId": json["slotId"],
    "clinic": AppointmentClinicFromJSON(json["clinic"]),
    "practitioner": AppointmentPractitionerFromJSON(json["practitioner"]),
    "startsAt": json["startsAt"],
    "endsAt": json["endsAt"],
    "kind": json["kind"],
    "status": json["status"],
    "arrivalRequestedAt": json["arrivalRequestedAt"] === void 0 ? void 0 : json["arrivalRequestedAt"] === null ? null : json["arrivalRequestedAt"],
    "checkedInAt": json["checkedInAt"] === void 0 ? void 0 : json["checkedInAt"] === null ? null : json["checkedInAt"],
    "practitionerAvailable": json["practitionerAvailable"],
    "bookingConfirmedAt": json["bookingConfirmedAt"] === void 0 ? void 0 : json["bookingConfirmedAt"] === null ? null : json["bookingConfirmedAt"],
    "cancellation": json["cancellation"] == null ? void 0 : ClinicCancellationFromJSON(json["cancellation"])
  };
}
function PatientAppointmentToJSON(json) {
  return PatientAppointmentToJSONTyped(json, false);
}
function PatientAppointmentToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "slotId": value["slotId"],
    "clinic": AppointmentClinicToJSON(value["clinic"]),
    "practitioner": AppointmentPractitionerToJSON(value["practitioner"]),
    "startsAt": value["startsAt"],
    "endsAt": value["endsAt"],
    "kind": value["kind"],
    "status": value["status"],
    "arrivalRequestedAt": value["arrivalRequestedAt"],
    "checkedInAt": value["checkedInAt"],
    "practitionerAvailable": value["practitionerAvailable"],
    "bookingConfirmedAt": value["bookingConfirmedAt"],
    "cancellation": ClinicCancellationToJSON(value["cancellation"])
  };
}

// clients/typescript/src/models/PatientAppointmentPage.ts
function instanceOfPatientAppointmentPage(value) {
  if (!("appointments" in value) || value["appointments"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function PatientAppointmentPageFromJSON(json) {
  return PatientAppointmentPageFromJSONTyped(json, false);
}
function PatientAppointmentPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "appointments": json["appointments"].map(PatientAppointmentFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function PatientAppointmentPageToJSON(json) {
  return PatientAppointmentPageToJSONTyped(json, false);
}
function PatientAppointmentPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "appointments": value["appointments"].map(PatientAppointmentToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/apis/AppointmentsApi.ts
var AppointmentsApi = class extends BaseAPI {
  /**
   * Creates request options for bookAppointment without sending the request
   */
  async bookAppointmentRequestOpts(requestParameters) {
    if (requestParameters["appointmentCreate"] == null) {
      throw new RequiredError(
        "appointmentCreate",
        'Required parameter "appointmentCreate" was null or undefined when calling bookAppointment().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/appointments`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: AppointmentCreateToJSON(requestParameters["appointmentCreate"])
    };
  }
  /**
   * A verified account books one upcoming open slot from a published clinic, with explicit consent to share its profile/contact details with that clinic team. The patient identity, clinic, clinician, public clinic contact snapshot and exact instants are derived by the server. Never submit a patient/account ID, role, status or replacement contact fields. The write atomically claims the slot, rejects overlapping active patient appointments across clinics and adds patient membership only if no membership exists, without changing staff roles. A matching patient/requestId retry returns the original appointment in its current state; changed input conflicts and a cancelled intent is never silently reopened. Booking creates scheduled status; it does not confirm physical arrival or send a booking email.
   */
  async bookAppointmentRaw(requestParameters, initOverrides) {
    const requestOptions = await this.bookAppointmentRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PatientAppointmentFromJSON(jsonValue));
  }
  /**
   * A verified account books one upcoming open slot from a published clinic, with explicit consent to share its profile/contact details with that clinic team. The patient identity, clinic, clinician, public clinic contact snapshot and exact instants are derived by the server. Never submit a patient/account ID, role, status or replacement contact fields. The write atomically claims the slot, rejects overlapping active patient appointments across clinics and adds patient membership only if no membership exists, without changing staff roles. A matching patient/requestId retry returns the original appointment in its current state; changed input conflicts and a cancelled intent is never silently reopened. Booking creates scheduled status; it does not confirm physical arrival or send a booking email.
   */
  async bookAppointment(requestParameters, initOverrides) {
    const response = await this.bookAppointmentRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for cancelMyAppointment without sending the request
   */
  async cancelMyAppointmentRequestOpts(requestParameters) {
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling cancelMyAppointment().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/appointments/{appointmentId}`;
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "DELETE",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * A patient may cancel their own scheduled or checked-in appointment, never another patient\'s record or an in-progress/completed consultation. Repeated cancellation is idempotent. State and ownership are rechecked inside the write. Only a still-future slot assigned to a current non-revoked practitioner can reopen; otherwise it is withdrawn. Records remain durable. Staff cancellation, arrival confirmation and handover are separate operations.
   */
  async cancelMyAppointmentRaw(requestParameters, initOverrides) {
    const requestOptions = await this.cancelMyAppointmentRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PatientAppointmentFromJSON(jsonValue));
  }
  /**
   * A patient may cancel their own scheduled or checked-in appointment, never another patient\'s record or an in-progress/completed consultation. Repeated cancellation is idempotent. State and ownership are rechecked inside the write. Only a still-future slot assigned to a current non-revoked practitioner can reopen; otherwise it is withdrawn. Records remain durable. Staff cancellation, arrival confirmation and handover are separate operations.
   */
  async cancelMyAppointment(requestParameters, initOverrides) {
    const response = await this.cancelMyAppointmentRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getMyAppointment without sending the request
   */
  async getMyAppointmentRequestOpts(requestParameters) {
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling getMyAppointment().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/appointments/{appointmentId}`;
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Patient ownership is checked on the server; an unrelated appointment is not found. Withdrawing public discovery never erases an existing patient\'s private appointment.
   */
  async getMyAppointmentRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getMyAppointmentRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PatientAppointmentFromJSON(jsonValue));
  }
  /**
   * Patient ownership is checked on the server; an unrelated appointment is not found. Withdrawing public discovery never erases an existing patient\'s private appointment.
   */
  async getMyAppointment(requestParameters, initOverrides) {
    const response = await this.getMyAppointmentRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for listMyAppointments without sending the request
   */
  async listMyAppointmentsRequestOpts(requestParameters) {
    const queryParameters = {};
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/appointments`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Only appointments owned by the verified account, including cancelled/history records. Chronological pages use startsAt/id; refresh from the first page to reconcile later state changes. Other patients, private staff contacts and internal clinic labels are excluded.
   */
  async listMyAppointmentsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.listMyAppointmentsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PatientAppointmentPageFromJSON(jsonValue));
  }
  /**
   * Only appointments owned by the verified account, including cancelled/history records. Chronological pages use startsAt/id; refresh from the first page to reconcile later state changes. Other patients, private staff contacts and internal clinic labels are excluded.
   */
  async listMyAppointments(requestParameters = {}, initOverrides) {
    const response = await this.listMyAppointmentsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for requestAppointmentArrival without sending the request
   */
  async requestAppointmentArrivalRequestOpts(requestParameters) {
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling requestAppointmentArrival().'
      );
    }
    if (requestParameters["arrivalRequest"] == null) {
      throw new RequiredError(
        "arrivalRequest",
        'Required parameter "arrivalRequest" was null or undefined when calling requestAppointmentArrival().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/appointments/{appointmentId}/arrival`;
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ArrivalRequestToJSON(requestParameters["arrivalRequest"])
    };
  }
  /**
   * Patient-only deliberate arrival request for an owned clinic appointment on its clinic-local day. This does not check the patient in: status remains scheduled until reception confirms presence. Repeating an accepted request keeps the first timestamp. Video admission is a separate flow.
   */
  async requestAppointmentArrivalRaw(requestParameters, initOverrides) {
    const requestOptions = await this.requestAppointmentArrivalRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PatientAppointmentFromJSON(jsonValue));
  }
  /**
   * Patient-only deliberate arrival request for an owned clinic appointment on its clinic-local day. This does not check the patient in: status remains scheduled until reception confirms presence. Repeating an accepted request keeps the first timestamp. Video admission is a separate flow.
   */
  async requestAppointmentArrival(requestParameters, initOverrides) {
    const response = await this.requestAppointmentArrivalRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/ManagedSlot.ts
var ManagedSlotKindEnum = {
  Clinic: "clinic",
  Video: "video"
};
var ManagedSlotStatusEnum = {
  Open: "open",
  Booked: "booked",
  Cancelled: "cancelled"
};
function instanceOfManagedSlot(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("publicName" in value) || value["publicName"] === void 0) return false;
  if (!("publicNameAr" in value) || value["publicNameAr"] === void 0) return false;
  if (!("startsAt" in value) || value["startsAt"] === void 0) return false;
  if (!("endsAt" in value) || value["endsAt"] === void 0) return false;
  if (!("kind" in value) || value["kind"] === void 0) return false;
  if (!("practitionerId" in value) || value["practitionerId"] === void 0) return false;
  if (!("status" in value) || value["status"] === void 0) return false;
  return true;
}
function ManagedSlotFromJSON(json) {
  return ManagedSlotFromJSONTyped(json, false);
}
function ManagedSlotFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "publicName": json["publicName"],
    "publicNameAr": json["publicNameAr"],
    "startsAt": json["startsAt"],
    "endsAt": json["endsAt"],
    "kind": json["kind"],
    "practitionerId": json["practitionerId"],
    "status": json["status"]
  };
}
function ManagedSlotToJSON(json) {
  return ManagedSlotToJSONTyped(json, false);
}
function ManagedSlotToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "publicName": value["publicName"],
    "publicNameAr": value["publicNameAr"],
    "startsAt": value["startsAt"],
    "endsAt": value["endsAt"],
    "kind": value["kind"],
    "practitionerId": value["practitionerId"],
    "status": value["status"]
  };
}

// clients/typescript/src/models/ManagedSlotPage.ts
function instanceOfManagedSlotPage(value) {
  if (!("slots" in value) || value["slots"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function ManagedSlotPageFromJSON(json) {
  return ManagedSlotPageFromJSONTyped(json, false);
}
function ManagedSlotPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "slots": json["slots"].map(ManagedSlotFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function ManagedSlotPageToJSON(json) {
  return ManagedSlotPageToJSONTyped(json, false);
}
function ManagedSlotPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "slots": value["slots"].map(ManagedSlotToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/models/PublicSlot.ts
var PublicSlotKindEnum = {
  Clinic: "clinic",
  Video: "video"
};
function instanceOfPublicSlot(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("publicName" in value) || value["publicName"] === void 0) return false;
  if (!("publicNameAr" in value) || value["publicNameAr"] === void 0) return false;
  if (!("startsAt" in value) || value["startsAt"] === void 0) return false;
  if (!("endsAt" in value) || value["endsAt"] === void 0) return false;
  if (!("kind" in value) || value["kind"] === void 0) return false;
  return true;
}
function PublicSlotFromJSON(json) {
  return PublicSlotFromJSONTyped(json, false);
}
function PublicSlotFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "publicName": json["publicName"],
    "publicNameAr": json["publicNameAr"],
    "startsAt": json["startsAt"],
    "endsAt": json["endsAt"],
    "kind": json["kind"]
  };
}
function PublicSlotToJSON(json) {
  return PublicSlotToJSONTyped(json, false);
}
function PublicSlotToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "publicName": value["publicName"],
    "publicNameAr": value["publicNameAr"],
    "startsAt": value["startsAt"],
    "endsAt": value["endsAt"],
    "kind": value["kind"]
  };
}

// clients/typescript/src/models/PublicSlotPage.ts
function instanceOfPublicSlotPage(value) {
  if (!("slots" in value) || value["slots"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function PublicSlotPageFromJSON(json) {
  return PublicSlotPageFromJSONTyped(json, false);
}
function PublicSlotPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "slots": json["slots"].map(PublicSlotFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function PublicSlotPageToJSON(json) {
  return PublicSlotPageToJSONTyped(json, false);
}
function PublicSlotPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "slots": value["slots"].map(PublicSlotToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/models/SlotCreate.ts
var SlotCreateKindEnum = {
  Clinic: "clinic",
  Video: "video"
};
function instanceOfSlotCreate(value) {
  if (!("practitionerId" in value) || value["practitionerId"] === void 0) return false;
  if (!("publicName" in value) || value["publicName"] === void 0) return false;
  if (!("publicNameAr" in value) || value["publicNameAr"] === void 0) return false;
  if (!("startsAt" in value) || value["startsAt"] === void 0) return false;
  if (!("durationMinutes" in value) || value["durationMinutes"] === void 0) return false;
  if (!("kind" in value) || value["kind"] === void 0) return false;
  if (!("confirmPublic" in value) || value["confirmPublic"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function SlotCreateFromJSON(json) {
  return SlotCreateFromJSONTyped(json, false);
}
function SlotCreateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "practitionerId": json["practitionerId"],
    "publicName": json["publicName"],
    "publicNameAr": json["publicNameAr"],
    "startsAt": json["startsAt"],
    "durationMinutes": json["durationMinutes"],
    "kind": json["kind"],
    "confirmPublic": json["confirmPublic"],
    "requestId": json["requestId"]
  };
}
function SlotCreateToJSON(json) {
  return SlotCreateToJSONTyped(json, false);
}
function SlotCreateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "practitionerId": value["practitionerId"],
    "publicName": value["publicName"],
    "publicNameAr": value["publicNameAr"],
    "startsAt": value["startsAt"],
    "durationMinutes": value["durationMinutes"],
    "kind": value["kind"],
    "confirmPublic": value["confirmPublic"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/apis/AvailabilityApi.ts
var AvailabilityApi = class extends BaseAPI {
  /**
   * Creates request options for cancelSlot without sending the request
   */
  async cancelSlotRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling cancelSlot().'
      );
    }
    if (requestParameters["slotId"] == null) {
      throw new RequiredError(
        "slotId",
        'Required parameter "slotId" was null or undefined when calling cancelSlot().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/slots/{slotId}`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{slotId}", encodeURIComponent(String(requestParameters["slotId"])));
    return {
      path: urlPath,
      method: "DELETE",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Owners or the assigned practitioner may withdraw an open upcoming slot. Cancellation is idempotent; a booked slot conflicts and must use appointment cancellation instead. A receptionist or patient cannot withdraw availability. Membership is rechecked in the write.
   */
  async cancelSlotRaw(requestParameters, initOverrides) {
    const requestOptions = await this.cancelSlotRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ManagedSlotFromJSON(jsonValue));
  }
  /**
   * Owners or the assigned practitioner may withdraw an open upcoming slot. Cancellation is idempotent; a booked slot conflicts and must use appointment cancellation instead. A receptionist or patient cannot withdraw availability. Membership is rechecked in the write.
   */
  async cancelSlot(requestParameters, initOverrides) {
    const response = await this.cancelSlotRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for createSlot without sending the request
   */
  async createSlotRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling createSlot().'
      );
    }
    if (requestParameters["slotCreate"] == null) {
      throw new RequiredError(
        "slotCreate",
        'Required parameter "slotCreate" was null or undefined when calling createSlot().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/slots`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: SlotCreateToJSON(requestParameters["slotCreate"])
    };
  }
  /**
   * An owner may create a slot for a current practitioner in their clinic; a practitioner may create only their own. Receptionists and patients cannot create availability. Starts within the next90days; duration5–180minutes in5minute increments. Overlapping active slots for the same practitioner across clinics conflict atomically. Reusing a requestId returns the original slot if its input matches, otherwise409. Public labels require explicit publication consent.
   */
  async createSlotRaw(requestParameters, initOverrides) {
    const requestOptions = await this.createSlotRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ManagedSlotFromJSON(jsonValue));
  }
  /**
   * An owner may create a slot for a current practitioner in their clinic; a practitioner may create only their own. Receptionists and patients cannot create availability. Starts within the next90days; duration5–180minutes in5minute increments. Overlapping active slots for the same practitioner across clinics conflict atomically. Reusing a requestId returns the original slot if its input matches, otherwise409. Public labels require explicit publication consent.
   */
  async createSlot(requestParameters, initOverrides) {
    const response = await this.createSlotRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getPublicSlot without sending the request
   */
  async getPublicSlotRequestOpts(requestParameters) {
    if (requestParameters["slug"] == null) {
      throw new RequiredError(
        "slug",
        'Required parameter "slug" was null or undefined when calling getPublicSlot().'
      );
    }
    if (requestParameters["slotId"] == null) {
      throw new RequiredError(
        "slotId",
        'Required parameter "slotId" was null or undefined when calling getPublicSlot().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    let urlPath = `/directory/{slug}/availability/{slotId}`;
    urlPath = urlPath.replace("{slug}", encodeURIComponent(String(requestParameters["slug"])));
    urlPath = urlPath.replace("{slotId}", encodeURIComponent(String(requestParameters["slotId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Retrieve one current upcoming open slot from its published clinic, including times selected from later availability pages. Allows confirmation after sign-in without trusting labels or timestamps from a URL or scanning arbitrary pages. Same publication/current-practitioner and90day rules as public listing; booked, withdrawn, past, mismatched and private slots are not found. No patient, booking, account or private staff fields are exposed.
   */
  async getPublicSlotRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getPublicSlotRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PublicSlotFromJSON(jsonValue));
  }
  /**
   * Retrieve one current upcoming open slot from its published clinic, including times selected from later availability pages. Allows confirmation after sign-in without trusting labels or timestamps from a URL or scanning arbitrary pages. Same publication/current-practitioner and90day rules as public listing; booked, withdrawn, past, mismatched and private slots are not found. No patient, booking, account or private staff fields are exposed.
   */
  async getPublicSlot(requestParameters, initOverrides) {
    const response = await this.getPublicSlotRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for listManagedSlots without sending the request
   */
  async listManagedSlotsRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling listManagedSlots().'
      );
    }
    const queryParameters = {};
    if (requestParameters["from"] != null) {
      queryParameters["from"] = requestParameters["from"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/slots`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Clinic owners and receptionists see their clinic\'s slots; other practitioners see only their own. Patients and unrelated accounts have no access. Includes cancelled slots for staff visibility.
   */
  async listManagedSlotsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.listManagedSlotsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ManagedSlotPageFromJSON(jsonValue));
  }
  /**
   * Clinic owners and receptionists see their clinic\'s slots; other practitioners see only their own. Patients and unrelated accounts have no access. Includes cancelled slots for staff visibility.
   */
  async listManagedSlots(requestParameters, initOverrides) {
    const response = await this.listManagedSlotsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for listPublicSlots without sending the request
   */
  async listPublicSlotsRequestOpts(requestParameters) {
    if (requestParameters["slug"] == null) {
      throw new RequiredError(
        "slug",
        'Required parameter "slug" was null or undefined when calling listPublicSlots().'
      );
    }
    const queryParameters = {};
    if (requestParameters["from"] != null) {
      queryParameters["from"] = requestParameters["from"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    const headerParameters = {};
    let urlPath = `/directory/{slug}/availability`;
    urlPath = urlPath.replace("{slug}", encodeURIComponent(String(requestParameters["slug"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Upcoming open slots from an explicitly published clinic. Public clinician labels are deliberately supplied by staff; no patient, staff-account or booking identifiers are exposed. An unpublished clinic is not found. Instants are UTC epoch milliseconds, displayed in the clinic timezone.
   */
  async listPublicSlotsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.listPublicSlotsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PublicSlotPageFromJSON(jsonValue));
  }
  /**
   * Upcoming open slots from an explicitly published clinic. Public clinician labels are deliberately supplied by staff; no patient, staff-account or booking identifiers are exposed. An unpublished clinic is not found. Instants are UTC epoch milliseconds, displayed in the clinic timezone.
   */
  async listPublicSlots(requestParameters, initOverrides) {
    const response = await this.listPublicSlotsRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/ApiError.ts
function instanceOfApiError(value) {
  if (!("code" in value) || value["code"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function ApiErrorFromJSON(json) {
  return ApiErrorFromJSONTyped(json, false);
}
function ApiErrorFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "code": json["code"],
    "requestId": json["requestId"]
  };
}
function ApiErrorToJSON(json) {
  return ApiErrorToJSONTyped(json, false);
}
function ApiErrorToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "code": value["code"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/CalendlyAuthorization.ts
function instanceOfCalendlyAuthorization(value) {
  if (!("authorizationUrl" in value) || value["authorizationUrl"] === void 0) return false;
  if (!("expiresAt" in value) || value["expiresAt"] === void 0) return false;
  return true;
}
function CalendlyAuthorizationFromJSON(json) {
  return CalendlyAuthorizationFromJSONTyped(json, false);
}
function CalendlyAuthorizationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "authorizationUrl": json["authorizationUrl"],
    "expiresAt": json["expiresAt"]
  };
}
function CalendlyAuthorizationToJSON(json) {
  return CalendlyAuthorizationToJSONTyped(json, false);
}
function CalendlyAuthorizationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "authorizationUrl": value["authorizationUrl"],
    "expiresAt": value["expiresAt"]
  };
}

// clients/typescript/src/models/CalendlyConnectComplete.ts
function instanceOfCalendlyConnectComplete(value) {
  if (!("confirmConnection" in value) || value["confirmConnection"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function CalendlyConnectCompleteFromJSON(json) {
  return CalendlyConnectCompleteFromJSONTyped(json, false);
}
function CalendlyConnectCompleteFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmConnection": json["confirmConnection"],
    "requestId": json["requestId"]
  };
}
function CalendlyConnectCompleteToJSON(json) {
  return CalendlyConnectCompleteToJSONTyped(json, false);
}
function CalendlyConnectCompleteToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmConnection": value["confirmConnection"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/CalendlyConnectStart.ts
function instanceOfCalendlyConnectStart(value) {
  if (!("confirmConnect" in value) || value["confirmConnect"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function CalendlyConnectStartFromJSON(json) {
  return CalendlyConnectStartFromJSONTyped(json, false);
}
function CalendlyConnectStartFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmConnect": json["confirmConnect"],
    "requestId": json["requestId"]
  };
}
function CalendlyConnectStartToJSON(json) {
  return CalendlyConnectStartToJSONTyped(json, false);
}
function CalendlyConnectStartToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmConnect": value["confirmConnect"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/CalendlyConnection.ts
var CalendlyConnectionStatusEnum = {
  NotConnected: "not_connected",
  Authorizing: "authorizing",
  PendingConfirmation: "pending_confirmation",
  Connected: "connected",
  ReconnectRequired: "reconnect_required"
};
function instanceOfCalendlyConnection(value) {
  if (!("status" in value) || value["status"] === void 0) return false;
  if (!("version" in value) || value["version"] === void 0) return false;
  if (!("providerName" in value) || value["providerName"] === void 0) return false;
  if (!("providerEmail" in value) || value["providerEmail"] === void 0) return false;
  if (!("connectedAt" in value) || value["connectedAt"] === void 0) return false;
  if (!("authorizationExpiresAt" in value) || value["authorizationExpiresAt"] === void 0) return false;
  if (!("revocationPending" in value) || value["revocationPending"] === void 0) return false;
  return true;
}
function CalendlyConnectionFromJSON(json) {
  return CalendlyConnectionFromJSONTyped(json, false);
}
function CalendlyConnectionFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "status": json["status"],
    "version": json["version"],
    "providerName": json["providerName"],
    "providerEmail": json["providerEmail"],
    "connectedAt": json["connectedAt"],
    "authorizationExpiresAt": json["authorizationExpiresAt"],
    "revocationPending": json["revocationPending"]
  };
}
function CalendlyConnectionToJSON(json) {
  return CalendlyConnectionToJSONTyped(json, false);
}
function CalendlyConnectionToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "status": value["status"],
    "version": value["version"],
    "providerName": value["providerName"],
    "providerEmail": value["providerEmail"],
    "connectedAt": value["connectedAt"],
    "authorizationExpiresAt": value["authorizationExpiresAt"],
    "revocationPending": value["revocationPending"]
  };
}

// clients/typescript/src/models/CalendlyDisconnect.ts
function instanceOfCalendlyDisconnect(value) {
  if (!("confirmDisconnect" in value) || value["confirmDisconnect"] === void 0) return false;
  if (!("expectedVersion" in value) || value["expectedVersion"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function CalendlyDisconnectFromJSON(json) {
  return CalendlyDisconnectFromJSONTyped(json, false);
}
function CalendlyDisconnectFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmDisconnect": json["confirmDisconnect"],
    "expectedVersion": json["expectedVersion"],
    "requestId": json["requestId"]
  };
}
function CalendlyDisconnectToJSON(json) {
  return CalendlyDisconnectToJSONTyped(json, false);
}
function CalendlyDisconnectToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmDisconnect": value["confirmDisconnect"],
    "expectedVersion": value["expectedVersion"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/apis/CalendlyApi.ts
var CalendlyApi = class extends BaseAPI {
  /**
   * Creates request options for beginCalendlyAuthorization without sending the request
   */
  async beginCalendlyAuthorizationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling beginCalendlyAuthorization().'
      );
    }
    if (requestParameters["calendlyConnectStart"] == null) {
      throw new RequiredError(
        "calendlyConnectStart",
        'Required parameter "calendlyConnectStart" was null or undefined when calling beginCalendlyAuthorization().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/integrations/calendly/authorize`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: CalendlyConnectStartToJSON(requestParameters["calendlyConnectStart"])
    };
  }
  /**
   * Fresh Firebase verification and current clinician membership required. This endpoint alone allows exact-origin credentialed CORS for its short-lived HttpOnly browser binding; general account routes remain bearer-only. No patient information is shared.
   */
  async beginCalendlyAuthorizationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.beginCalendlyAuthorizationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => CalendlyAuthorizationFromJSON(jsonValue));
  }
  /**
   * Fresh Firebase verification and current clinician membership required. This endpoint alone allows exact-origin credentialed CORS for its short-lived HttpOnly browser binding; general account routes remain bearer-only. No patient information is shared.
   */
  async beginCalendlyAuthorization(requestParameters, initOverrides) {
    const response = await this.beginCalendlyAuthorizationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for completeCalendlyAuthorization without sending the request
   */
  async completeCalendlyAuthorizationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling completeCalendlyAuthorization().'
      );
    }
    if (requestParameters["calendlyConnectComplete"] == null) {
      throw new RequiredError(
        "calendlyConnectComplete",
        'Required parameter "calendlyConnectComplete" was null or undefined when calling completeCalendlyAuthorization().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/integrations/calendly/complete`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: CalendlyConnectCompleteToJSON(requestParameters["calendlyConnectComplete"])
    };
  }
  /**
   * After the browser callback, fresh bearer authentication and explicit confirmation complete the same clinician/clinic attempt exactly once. Provider exchange uses server-held encrypted code/verifier; none is accepted from client fields.
   */
  async completeCalendlyAuthorizationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.completeCalendlyAuthorizationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => CalendlyConnectionFromJSON(jsonValue));
  }
  /**
   * After the browser callback, fresh bearer authentication and explicit confirmation complete the same clinician/clinic attempt exactly once. Provider exchange uses server-held encrypted code/verifier; none is accepted from client fields.
   */
  async completeCalendlyAuthorization(requestParameters, initOverrides) {
    const response = await this.completeCalendlyAuthorizationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for disconnectCalendly without sending the request
   */
  async disconnectCalendlyRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling disconnectCalendly().'
      );
    }
    if (requestParameters["calendlyDisconnect"] == null) {
      throw new RequiredError(
        "calendlyDisconnect",
        'Required parameter "calendlyDisconnect" was null or undefined when calling disconnectCalendly().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/integrations/calendly`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "DELETE",
      headers: headerParameters,
      query: queryParameters,
      body: CalendlyDisconnectToJSON(requestParameters["calendlyDisconnect"])
    };
  }
  /**
   * Explicitly disable this clinician connection locally before provider revocation. A pending upstream revocation must never permit new sync work.
   */
  async disconnectCalendlyRaw(requestParameters, initOverrides) {
    const requestOptions = await this.disconnectCalendlyRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => CalendlyConnectionFromJSON(jsonValue));
  }
  /**
   * Explicitly disable this clinician connection locally before provider revocation. A pending upstream revocation must never permit new sync work.
   */
  async disconnectCalendly(requestParameters, initOverrides) {
    const response = await this.disconnectCalendlyRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getCalendlyConnection without sending the request
   */
  async getCalendlyConnectionRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getCalendlyConnection().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/integrations/calendly`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Current practitioner only; ownership or reception rights do not grant another clinician connection access. Provider tokens, state and codes never appear in this projection.
   */
  async getCalendlyConnectionRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getCalendlyConnectionRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => CalendlyConnectionFromJSON(jsonValue));
  }
  /**
   * Current practitioner only; ownership or reception rights do not grant another clinician connection access. Provider tokens, state and codes never appear in this projection.
   */
  async getCalendlyConnection(requestParameters, initOverrides) {
    const response = await this.getCalendlyConnectionRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for receiveCalendlyBrowserCallback without sending the request
   */
  async receiveCalendlyBrowserCallbackRequestOpts(requestParameters) {
    if (requestParameters["state"] == null) {
      throw new RequiredError(
        "state",
        'Required parameter "state" was null or undefined when calling receiveCalendlyBrowserCallback().'
      );
    }
    const queryParameters = {};
    if (requestParameters["state"] != null) {
      queryParameters["state"] = requestParameters["state"];
    }
    if (requestParameters["code"] != null) {
      queryParameters["code"] = requestParameters["code"];
    }
    if (requestParameters["error"] != null) {
      queryParameters["error"] = requestParameters["error"];
    }
    const headerParameters = {};
    let urlPath = `/integrations/calendly/callback`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Provider browser navigation only, never a client SDK login operation. State and HttpOnly browser binding must both match; stage the code encrypted and redirect to the fixed app without codes/state/identifiers. State alone never grants Firebase identity or a connected account. The freshly bearer-authenticated completion endpoint remains required.
   */
  async receiveCalendlyBrowserCallbackRaw(requestParameters, initOverrides) {
    const requestOptions = await this.receiveCalendlyBrowserCallbackRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ApiErrorFromJSON(jsonValue));
  }
  /**
   * Provider browser navigation only, never a client SDK login operation. State and HttpOnly browser binding must both match; stage the code encrypted and redirect to the fixed app without codes/state/identifiers. State alone never grants Firebase identity or a connected account. The freshly bearer-authenticated completion endpoint remains required.
   */
  async receiveCalendlyBrowserCallback(requestParameters, initOverrides) {
    const response = await this.receiveCalendlyBrowserCallbackRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/ClinicCreate.ts
function instanceOfClinicCreate(value) {
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("timezone" in value) || value["timezone"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function ClinicCreateFromJSON(json) {
  return ClinicCreateFromJSONTyped(json, false);
}
function ClinicCreateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "name": json["name"],
    "timezone": json["timezone"],
    "requestId": json["requestId"]
  };
}
function ClinicCreateToJSON(json) {
  return ClinicCreateToJSONTyped(json, false);
}
function ClinicCreateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "name": value["name"],
    "timezone": value["timezone"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/apis/ClinicsApi.ts
var ClinicsApi = class extends BaseAPI {
  /**
   * Creates request options for createClinic without sending the request
   */
  async createClinicRequestOpts(requestParameters) {
    if (requestParameters["clinicCreate"] == null) {
      throw new RequiredError(
        "clinicCreate",
        'Required parameter "clinicCreate" was null or undefined when calling createClinic().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ClinicCreateToJSON(requestParameters["clinicCreate"])
    };
  }
  /**
   */
  async createClinicRaw(requestParameters, initOverrides) {
    const requestOptions = await this.createClinicRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ClinicMembershipFromJSON(jsonValue));
  }
  /**
   */
  async createClinic(requestParameters, initOverrides) {
    const response = await this.createClinicRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/ConsultationComplete.ts
function instanceOfConsultationComplete(value) {
  if (!("confirmComplete" in value) || value["confirmComplete"] === void 0) return false;
  return true;
}
function ConsultationCompleteFromJSON(json) {
  return ConsultationCompleteFromJSONTyped(json, false);
}
function ConsultationCompleteFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmComplete": json["confirmComplete"]
  };
}
function ConsultationCompleteToJSON(json) {
  return ConsultationCompleteToJSONTyped(json, false);
}
function ConsultationCompleteToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmComplete": value["confirmComplete"]
  };
}

// clients/typescript/src/models/ConsultationStart.ts
function instanceOfConsultationStart(value) {
  if (!("confirmStart" in value) || value["confirmStart"] === void 0) return false;
  return true;
}
function ConsultationStartFromJSON(json) {
  return ConsultationStartFromJSONTyped(json, false);
}
function ConsultationStartFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmStart": json["confirmStart"]
  };
}
function ConsultationStartToJSON(json) {
  return ConsultationStartToJSONTyped(json, false);
}
function ConsultationStartToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmStart": value["confirmStart"]
  };
}

// clients/typescript/src/models/AppointmentPatientContact.ts
function instanceOfAppointmentPatientContact(value) {
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("email" in value) || value["email"] === void 0) return false;
  if (!("phone" in value) || value["phone"] === void 0) return false;
  return true;
}
function AppointmentPatientContactFromJSON(json) {
  return AppointmentPatientContactFromJSONTyped(json, false);
}
function AppointmentPatientContactFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "name": json["name"],
    "email": json["email"],
    "phone": json["phone"]
  };
}
function AppointmentPatientContactToJSON(json) {
  return AppointmentPatientContactToJSONTyped(json, false);
}
function AppointmentPatientContactToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "name": value["name"],
    "email": value["email"],
    "phone": value["phone"]
  };
}

// clients/typescript/src/models/StaffAppointment.ts
function instanceOfStaffAppointment(value) {
  if (!("appointment" in value) || value["appointment"] === void 0) return false;
  if (!("patient" in value) || value["patient"] === void 0) return false;
  return true;
}
function StaffAppointmentFromJSON(json) {
  return StaffAppointmentFromJSONTyped(json, false);
}
function StaffAppointmentFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "appointment": PatientAppointmentFromJSON(json["appointment"]),
    "patient": AppointmentPatientContactFromJSON(json["patient"]),
    "canManageConsultation": json["canManageConsultation"] == null ? void 0 : json["canManageConsultation"],
    "canConfirmBooking": json["canConfirmBooking"] == null ? void 0 : json["canConfirmBooking"],
    "canRejectBooking": json["canRejectBooking"] == null ? void 0 : json["canRejectBooking"],
    "queueRank": json["queueRank"] === void 0 ? void 0 : json["queueRank"] === null ? null : json["queueRank"]
  };
}
function StaffAppointmentToJSON(json) {
  return StaffAppointmentToJSONTyped(json, false);
}
function StaffAppointmentToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "appointment": PatientAppointmentToJSON(value["appointment"]),
    "patient": AppointmentPatientContactToJSON(value["patient"]),
    "canManageConsultation": value["canManageConsultation"],
    "canConfirmBooking": value["canConfirmBooking"],
    "canRejectBooking": value["canRejectBooking"],
    "queueRank": value["queueRank"]
  };
}

// clients/typescript/src/apis/ConsultationsApi.ts
var ConsultationsApi = class extends BaseAPI {
  /**
   * Creates request options for completeClinicConsultation without sending the request
   */
  async completeClinicConsultationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling completeClinicConsultation().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling completeClinicConsultation().'
      );
    }
    if (requestParameters["consultationComplete"] == null) {
      throw new RequiredError(
        "consultationComplete",
        'Required parameter "consultationComplete" was null or undefined when calling completeClinicConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/{appointmentId}/consultation/complete`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ConsultationCompleteToJSON(requestParameters["consultationComplete"])
    };
  }
  /**
   * Complete only an already started physical consultation; an overnight consultation can still be completed. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.
   */
  async completeClinicConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.completeClinicConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffAppointmentFromJSON(jsonValue));
  }
  /**
   * Complete only an already started physical consultation; an overnight consultation can still be completed. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.
   */
  async completeClinicConsultation(requestParameters, initOverrides) {
    const response = await this.completeClinicConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for startClinicConsultation without sending the request
   */
  async startClinicConsultationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling startClinicConsultation().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling startClinicConsultation().'
      );
    }
    if (requestParameters["consultationStart"] == null) {
      throw new RequiredError(
        "consultationStart",
        'Required parameter "consultationStart" was null or undefined when calling startClinicConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/{appointmentId}/consultation/start`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ConsultationStartToJSON(requestParameters["consultationStart"])
    };
  }
  /**
   * Start only a physically checked-in appointment on its clinic-local day. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.
   */
  async startClinicConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.startClinicConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffAppointmentFromJSON(jsonValue));
  }
  /**
   * Start only a physically checked-in appointment on its clinic-local day. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.
   */
  async startClinicConsultation(requestParameters, initOverrides) {
    const response = await this.startClinicConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/PublicClinicSummary.ts
function instanceOfPublicClinicSummary(value) {
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("slug" in value) || value["slug"] === void 0) return false;
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("nameAr" in value) || value["nameAr"] === void 0) return false;
  if (!("specialty" in value) || value["specialty"] === void 0) return false;
  if (!("specialtyAr" in value) || value["specialtyAr"] === void 0) return false;
  if (!("location" in value) || value["location"] === void 0) return false;
  if (!("locationAr" in value) || value["locationAr"] === void 0) return false;
  return true;
}
function PublicClinicSummaryFromJSON(json) {
  return PublicClinicSummaryFromJSONTyped(json, false);
}
function PublicClinicSummaryFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicId": json["clinicId"],
    "slug": json["slug"],
    "name": json["name"],
    "nameAr": json["nameAr"],
    "specialty": json["specialty"],
    "specialtyAr": json["specialtyAr"],
    "location": json["location"],
    "locationAr": json["locationAr"]
  };
}
function PublicClinicSummaryToJSON(json) {
  return PublicClinicSummaryToJSONTyped(json, false);
}
function PublicClinicSummaryToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicId": value["clinicId"],
    "slug": value["slug"],
    "name": value["name"],
    "nameAr": value["nameAr"],
    "specialty": value["specialty"],
    "specialtyAr": value["specialtyAr"],
    "location": value["location"],
    "locationAr": value["locationAr"]
  };
}

// clients/typescript/src/models/DirectoryPage.ts
function instanceOfDirectoryPage(value) {
  if (!("clinics" in value) || value["clinics"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function DirectoryPageFromJSON(json) {
  return DirectoryPageFromJSONTyped(json, false);
}
function DirectoryPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinics": json["clinics"].map(PublicClinicSummaryFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function DirectoryPageToJSON(json) {
  return DirectoryPageToJSONTyped(json, false);
}
function DirectoryPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinics": value["clinics"].map(PublicClinicSummaryToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/models/DirectoryProfile.ts
function instanceOfDirectoryProfile(value) {
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("nameAr" in value) || value["nameAr"] === void 0) return false;
  if (!("specialty" in value) || value["specialty"] === void 0) return false;
  if (!("specialtyAr" in value) || value["specialtyAr"] === void 0) return false;
  if (!("location" in value) || value["location"] === void 0) return false;
  if (!("locationAr" in value) || value["locationAr"] === void 0) return false;
  if (!("description" in value) || value["description"] === void 0) return false;
  if (!("descriptionAr" in value) || value["descriptionAr"] === void 0) return false;
  if (!("publicPhone" in value) || value["publicPhone"] === void 0) return false;
  if (!("publicEmail" in value) || value["publicEmail"] === void 0) return false;
  return true;
}
function DirectoryProfileFromJSON(json) {
  return DirectoryProfileFromJSONTyped(json, false);
}
function DirectoryProfileFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "name": json["name"],
    "nameAr": json["nameAr"],
    "specialty": json["specialty"],
    "specialtyAr": json["specialtyAr"],
    "location": json["location"],
    "locationAr": json["locationAr"],
    "description": json["description"],
    "descriptionAr": json["descriptionAr"],
    "publicPhone": json["publicPhone"],
    "additionalPublicPhones": json["additionalPublicPhones"] == null ? void 0 : new Set(json["additionalPublicPhones"]),
    "publicEmail": json["publicEmail"]
  };
}
function DirectoryProfileToJSON(json) {
  return DirectoryProfileToJSONTyped(json, false);
}
function DirectoryProfileToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "name": value["name"],
    "nameAr": value["nameAr"],
    "specialty": value["specialty"],
    "specialtyAr": value["specialtyAr"],
    "location": value["location"],
    "locationAr": value["locationAr"],
    "description": value["description"],
    "descriptionAr": value["descriptionAr"],
    "publicPhone": value["publicPhone"],
    "additionalPublicPhones": value["additionalPublicPhones"] == null ? void 0 : Array.from(value["additionalPublicPhones"]),
    "publicEmail": value["publicEmail"]
  };
}

// clients/typescript/src/models/DirectorySettings.ts
function instanceOfDirectorySettings(value) {
  if (!("published" in value) || value["published"] === void 0) return false;
  return true;
}
function DirectorySettingsFromJSON(json) {
  return DirectorySettingsFromJSONTyped(json, false);
}
function DirectorySettingsFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "published": json["published"],
    "profile": json["profile"] == null ? void 0 : DirectoryProfileFromJSON(json["profile"])
  };
}
function DirectorySettingsToJSON(json) {
  return DirectorySettingsToJSONTyped(json, false);
}
function DirectorySettingsToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "published": value["published"],
    "profile": DirectoryProfileToJSON(value["profile"])
  };
}

// clients/typescript/src/models/DirectoryUpdate.ts
function instanceOfDirectoryUpdate(value) {
  if (!("published" in value) || value["published"] === void 0) return false;
  return true;
}
function DirectoryUpdateFromJSON(json) {
  return DirectoryUpdateFromJSONTyped(json, false);
}
function DirectoryUpdateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "published": json["published"],
    "profile": json["profile"] == null ? void 0 : DirectoryProfileFromJSON(json["profile"]),
    "confirmPublic": json["confirmPublic"] == null ? void 0 : json["confirmPublic"]
  };
}
function DirectoryUpdateToJSON(json) {
  return DirectoryUpdateToJSONTyped(json, false);
}
function DirectoryUpdateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "published": value["published"],
    "profile": DirectoryProfileToJSON(value["profile"]),
    "confirmPublic": value["confirmPublic"]
  };
}

// clients/typescript/src/models/PublicClinic.ts
var PublicClinicQueuePolicyEnum = {
  Arrival: "arrival",
  Managed: "managed"
};
function instanceOfPublicClinic(value) {
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("slug" in value) || value["slug"] === void 0) return false;
  if (!("timezone" in value) || value["timezone"] === void 0) return false;
  if (!("profile" in value) || value["profile"] === void 0) return false;
  return true;
}
function PublicClinicFromJSON(json) {
  return PublicClinicFromJSONTyped(json, false);
}
function PublicClinicFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicId": json["clinicId"],
    "slug": json["slug"],
    "timezone": json["timezone"],
    "profile": DirectoryProfileFromJSON(json["profile"]),
    "queuePolicy": json["queuePolicy"] == null ? void 0 : json["queuePolicy"]
  };
}
function PublicClinicToJSON(json) {
  return PublicClinicToJSONTyped(json, false);
}
function PublicClinicToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicId": value["clinicId"],
    "slug": value["slug"],
    "timezone": value["timezone"],
    "profile": DirectoryProfileToJSON(value["profile"]),
    "queuePolicy": value["queuePolicy"]
  };
}

// clients/typescript/src/apis/DirectoryApi.ts
var DirectoryApi = class extends BaseAPI {
  /**
   * Creates request options for getClinicDirectorySettings without sending the request
   */
  async getClinicDirectorySettingsRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getClinicDirectorySettings().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/directory`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Owner-only draft/public settings. New clinics are unpublished and have no profile.
   */
  async getClinicDirectorySettingsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getClinicDirectorySettingsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => DirectorySettingsFromJSON(jsonValue));
  }
  /**
   * Owner-only draft/public settings. New clinics are unpublished and have no profile.
   */
  async getClinicDirectorySettings(requestParameters, initOverrides) {
    const response = await this.getClinicDirectorySettingsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getPublicClinic without sending the request
   */
  async getPublicClinicRequestOpts(requestParameters) {
    if (requestParameters["slug"] == null) {
      throw new RequiredError(
        "slug",
        'Required parameter "slug" was null or undefined when calling getPublicClinic().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    let urlPath = `/directory/{slug}`;
    urlPath = urlPath.replace("{slug}", encodeURIComponent(String(requestParameters["slug"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * An explicitly published clinic profile. Private or withdrawn clinics return404.
   */
  async getPublicClinicRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getPublicClinicRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PublicClinicFromJSON(jsonValue));
  }
  /**
   * An explicitly published clinic profile. Private or withdrawn clinics return404.
   */
  async getPublicClinic(requestParameters, initOverrides) {
    const response = await this.getPublicClinicRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for listPublicClinics without sending the request
   */
  async listPublicClinicsRequestOpts(requestParameters) {
    const queryParameters = {};
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    if (requestParameters["specialty"] != null) {
      queryParameters["specialty"] = requestParameters["specialty"];
    }
    if (requestParameters["location"] != null) {
      queryParameters["location"] = requestParameters["location"];
    }
    const headerParameters = {};
    let urlPath = `/directory`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Only explicitly published clinic summaries. No staff, patient or appointment data.
   */
  async listPublicClinicsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.listPublicClinicsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => DirectoryPageFromJSON(jsonValue));
  }
  /**
   * Only explicitly published clinic summaries. No staff, patient or appointment data.
   */
  async listPublicClinics(requestParameters = {}, initOverrides) {
    const response = await this.listPublicClinicsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for updateClinicDirectorySettings without sending the request
   */
  async updateClinicDirectorySettingsRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling updateClinicDirectorySettings().'
      );
    }
    if (requestParameters["directoryUpdate"] == null) {
      throw new RequiredError(
        "directoryUpdate",
        'Required parameter "directoryUpdate" was null or undefined when calling updateClinicDirectorySettings().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/directory`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "PATCH",
      headers: headerParameters,
      query: queryParameters,
      body: DirectoryUpdateToJSON(requestParameters["directoryUpdate"])
    };
  }
  /**
   * Owner-only explicit publication or withdrawal. Publishing requires profile and confirmPublic=true. Public contact fields are never copied from accounts. published=false withdraws immediately and may omit profile to retain the owner\'s draft. No availability or verification claims are invented.
   */
  async updateClinicDirectorySettingsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.updateClinicDirectorySettingsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => DirectorySettingsFromJSON(jsonValue));
  }
  /**
   * Owner-only explicit publication or withdrawal. Publishing requires profile and confirmPublic=true. Public contact fields are never copied from accounts. published=false withdraws immediately and may omit profile to retain the owner\'s draft. No availability or verification claims are invented.
   */
  async updateClinicDirectorySettings(requestParameters, initOverrides) {
    const response = await this.updateClinicDirectorySettingsRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/NotificationClinic.ts
function instanceOfNotificationClinic(value) {
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("nameAr" in value) || value["nameAr"] === void 0) return false;
  return true;
}
function NotificationClinicFromJSON(json) {
  return NotificationClinicFromJSONTyped(json, false);
}
function NotificationClinicFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicId": json["clinicId"],
    "name": json["name"],
    "nameAr": json["nameAr"]
  };
}
function NotificationClinicToJSON(json) {
  return NotificationClinicToJSONTyped(json, false);
}
function NotificationClinicToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicId": value["clinicId"],
    "name": value["name"],
    "nameAr": value["nameAr"]
  };
}

// clients/typescript/src/models/InboxNotification.ts
var InboxNotificationKindEnum = {
  AppointmentBooked: "appointment_booked",
  ArrivalRequested: "arrival_requested",
  PatientCheckedIn: "patient_checked_in",
  ConsultationStarted: "consultation_started",
  ConsultationCompleted: "consultation_completed",
  AppointmentCancelled: "appointment_cancelled",
  VideoRequested: "video_requested",
  VideoAdmitted: "video_admitted"
};
function instanceOfInboxNotification(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("kind" in value) || value["kind"] === void 0) return false;
  if (!("occurredAt" in value) || value["occurredAt"] === void 0) return false;
  if (!("readAt" in value) || value["readAt"] === void 0) return false;
  if (!("clinic" in value) || value["clinic"] === void 0) return false;
  if (!("appointmentId" in value) || value["appointmentId"] === void 0) return false;
  return true;
}
function InboxNotificationFromJSON(json) {
  return InboxNotificationFromJSONTyped(json, false);
}
function InboxNotificationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "kind": json["kind"],
    "occurredAt": json["occurredAt"],
    "readAt": json["readAt"],
    "clinic": NotificationClinicFromJSON(json["clinic"]),
    "appointmentId": json["appointmentId"]
  };
}
function InboxNotificationToJSON(json) {
  return InboxNotificationToJSONTyped(json, false);
}
function InboxNotificationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "kind": value["kind"],
    "occurredAt": value["occurredAt"],
    "readAt": value["readAt"],
    "clinic": NotificationClinicToJSON(value["clinic"]),
    "appointmentId": value["appointmentId"]
  };
}

// clients/typescript/src/models/NotificationPage.ts
var NotificationPageRefreshAfterSecondsEnum = {
  NUMBER_30: 30
};
function instanceOfNotificationPage(value) {
  if (!("notifications" in value) || value["notifications"] === void 0) return false;
  if (!("unreadCount" in value) || value["unreadCount"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  if (!("generatedAt" in value) || value["generatedAt"] === void 0) return false;
  if (!("refreshAfterSeconds" in value) || value["refreshAfterSeconds"] === void 0) return false;
  if (value["refreshAfterSeconds"] !== 30) return false;
  return true;
}
function NotificationPageFromJSON(json) {
  return NotificationPageFromJSONTyped(json, false);
}
function NotificationPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "notifications": json["notifications"].map(InboxNotificationFromJSON),
    "unreadCount": json["unreadCount"],
    "nextAfter": json["nextAfter"],
    "generatedAt": json["generatedAt"],
    "refreshAfterSeconds": json["refreshAfterSeconds"]
  };
}
function NotificationPageToJSON(json) {
  return NotificationPageToJSONTyped(json, false);
}
function NotificationPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "notifications": value["notifications"].map(InboxNotificationToJSON),
    "unreadCount": value["unreadCount"],
    "nextAfter": value["nextAfter"],
    "generatedAt": value["generatedAt"],
    "refreshAfterSeconds": value["refreshAfterSeconds"]
  };
}

// clients/typescript/src/models/NotificationRead.ts
function instanceOfNotificationRead(value) {
  if (!("confirmRead" in value) || value["confirmRead"] === void 0) return false;
  return true;
}
function NotificationReadFromJSON(json) {
  return NotificationReadFromJSONTyped(json, false);
}
function NotificationReadFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmRead": json["confirmRead"]
  };
}
function NotificationReadToJSON(json) {
  return NotificationReadToJSONTyped(json, false);
}
function NotificationReadToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmRead": value["confirmRead"]
  };
}

// clients/typescript/src/apis/NotificationsApi.ts
var NotificationsApi = class extends BaseAPI {
  /**
   * Creates request options for getMyNotifications without sending the request
   */
  async getMyNotificationsRequestOpts(requestParameters) {
    const queryParameters = {};
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    if (requestParameters["unreadOnly"] != null) {
      queryParameters["unreadOnly"] = requestParameters["unreadOnly"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/notifications`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Live-verified recipient inbox only. Newest-first immutable event order uses occurredAt then id; cursor is opaque and never a browser route or analytics value. Each response rechecks current patient ownership or current scoped clinic staff access before returning items. Offboarded staff, deleted identities/patients and inaccessible appointments disappear from both items and unread count. Existing patient care remains readable after publication withdrawal/platform pause. Notification category is localized by the client; no patient names, contact details, clinical notes, free-form messages, provider errors or externally supplied URLs are stored in this projection. Counts and rows share a consistent database snapshot. Foreground polling is30seconds with cancellation/backoff/stale UI.
   */
  async getMyNotificationsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getMyNotificationsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => NotificationPageFromJSON(jsonValue));
  }
  /**
   * Live-verified recipient inbox only. Newest-first immutable event order uses occurredAt then id; cursor is opaque and never a browser route or analytics value. Each response rechecks current patient ownership or current scoped clinic staff access before returning items. Offboarded staff, deleted identities/patients and inaccessible appointments disappear from both items and unread count. Existing patient care remains readable after publication withdrawal/platform pause. Notification category is localized by the client; no patient names, contact details, clinical notes, free-form messages, provider errors or externally supplied URLs are stored in this projection. Counts and rows share a consistent database snapshot. Foreground polling is30seconds with cancellation/backoff/stale UI.
   */
  async getMyNotifications(requestParameters = {}, initOverrides) {
    const response = await this.getMyNotificationsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for markMyNotificationRead without sending the request
   */
  async markMyNotificationReadRequestOpts(requestParameters) {
    if (requestParameters["notificationId"] == null) {
      throw new RequiredError(
        "notificationId",
        'Required parameter "notificationId" was null or undefined when calling markMyNotificationRead().'
      );
    }
    if (requestParameters["notificationRead"] == null) {
      throw new RequiredError(
        "notificationRead",
        'Required parameter "notificationRead" was null or undefined when calling markMyNotificationRead().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/notifications/{notificationId}/read`;
    urlPath = urlPath.replace("{notificationId}", encodeURIComponent(String(requestParameters["notificationId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: NotificationReadToJSON(requestParameters["notificationRead"])
    };
  }
  /**
   * Only the current live recipient can acknowledge an accessible item. Recipient and appointment/clinic permissions are rechecked in the atomic write. First readAt is immutable; matching retries return the current item without moving its timestamp. Other recipients and no-longer-accessible items return404. No client timestamp, user/clinic identity, category or message may be submitted. All responses are no-store.
   */
  async markMyNotificationReadRaw(requestParameters, initOverrides) {
    const requestOptions = await this.markMyNotificationReadRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => InboxNotificationFromJSON(jsonValue));
  }
  /**
   * Only the current live recipient can acknowledge an accessible item. Recipient and appointment/clinic permissions are rechecked in the atomic write. First readAt is immutable; matching retries return the current item without moving its timestamp. Other recipients and no-longer-accessible items return404. No client timestamp, user/clinic identity, category or message may be submitted. All responses are no-store.
   */
  async markMyNotificationRead(requestParameters, initOverrides) {
    const response = await this.markMyNotificationReadRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/BookingConfirmation.ts
function instanceOfBookingConfirmation(value) {
  if (!("confirmBooking" in value) || value["confirmBooking"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function BookingConfirmationFromJSON(json) {
  return BookingConfirmationFromJSONTyped(json, false);
}
function BookingConfirmationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmBooking": json["confirmBooking"],
    "requestId": json["requestId"]
  };
}
function BookingConfirmationToJSON(json) {
  return BookingConfirmationToJSONTyped(json, false);
}
function BookingConfirmationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmBooking": value["confirmBooking"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/CheckInConfirmation.ts
function instanceOfCheckInConfirmation(value) {
  if (!("confirmPresent" in value) || value["confirmPresent"] === void 0) return false;
  if (!("patientPhone" in value) || value["patientPhone"] === void 0) return false;
  return true;
}
function CheckInConfirmationFromJSON(json) {
  return CheckInConfirmationFromJSONTyped(json, false);
}
function CheckInConfirmationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmPresent": json["confirmPresent"],
    "patientPhone": json["patientPhone"],
    "patientName": json["patientName"] == null ? void 0 : json["patientName"]
  };
}
function CheckInConfirmationToJSON(json) {
  return CheckInConfirmationToJSONTyped(json, false);
}
function CheckInConfirmationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmPresent": value["confirmPresent"],
    "patientPhone": value["patientPhone"],
    "patientName": value["patientName"]
  };
}

// clients/typescript/src/models/ClinicBookingRejection.ts
function instanceOfClinicBookingRejection(value) {
  if (!("confirmPhoneFollowUp" in value) || value["confirmPhoneFollowUp"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function ClinicBookingRejectionFromJSON(json) {
  return ClinicBookingRejectionFromJSONTyped(json, false);
}
function ClinicBookingRejectionFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmPhoneFollowUp": json["confirmPhoneFollowUp"],
    "requestId": json["requestId"]
  };
}
function ClinicBookingRejectionToJSON(json) {
  return ClinicBookingRejectionToJSONTyped(json, false);
}
function ClinicBookingRejectionToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmPhoneFollowUp": value["confirmPhoneFollowUp"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/ClinicPatientContact.ts
function instanceOfClinicPatientContact(value) {
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("phone" in value) || value["phone"] === void 0) return false;
  return true;
}
function ClinicPatientContactFromJSON(json) {
  return ClinicPatientContactFromJSONTyped(json, false);
}
function ClinicPatientContactFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "name": json["name"],
    "phone": json["phone"]
  };
}
function ClinicPatientContactToJSON(json) {
  return ClinicPatientContactToJSONTyped(json, false);
}
function ClinicPatientContactToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "name": value["name"],
    "phone": value["phone"]
  };
}

// clients/typescript/src/models/OfficeAppointment.ts
var OfficeAppointmentSourceEnum = {
  Office: "office",
  WalkIn: "walk_in"
};
var OfficeAppointmentStatusEnum = {
  Scheduled: "scheduled",
  CheckedIn: "checked_in",
  InConsultation: "in_consultation",
  Completed: "completed",
  Cancelled: "cancelled",
  NoShow: "no_show"
};
function instanceOfOfficeAppointment(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("slotId" in value) || value["slotId"] === void 0) return false;
  if (!("source" in value) || value["source"] === void 0) return false;
  if (!("contact" in value) || value["contact"] === void 0) return false;
  if (!("practitioner" in value) || value["practitioner"] === void 0) return false;
  if (!("startsAt" in value) || value["startsAt"] === void 0) return false;
  if (!("endsAt" in value) || value["endsAt"] === void 0) return false;
  if (!("timezone" in value) || value["timezone"] === void 0) return false;
  if (!("status" in value) || value["status"] === void 0) return false;
  if (!("bookingConfirmedAt" in value) || value["bookingConfirmedAt"] === void 0) return false;
  if (!("checkedInAt" in value) || value["checkedInAt"] === void 0) return false;
  if (!("canManageConsultation" in value) || value["canManageConsultation"] === void 0) return false;
  return true;
}
function OfficeAppointmentFromJSON(json) {
  return OfficeAppointmentFromJSONTyped(json, false);
}
function OfficeAppointmentFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "clinicId": json["clinicId"],
    "slotId": json["slotId"],
    "source": json["source"],
    "contact": ClinicPatientContactFromJSON(json["contact"]),
    "practitioner": AppointmentPractitionerFromJSON(json["practitioner"]),
    "startsAt": json["startsAt"],
    "endsAt": json["endsAt"],
    "timezone": json["timezone"],
    "status": json["status"],
    "bookingConfirmedAt": json["bookingConfirmedAt"],
    "checkedInAt": json["checkedInAt"],
    "queueRank": json["queueRank"] === void 0 ? void 0 : json["queueRank"] === null ? null : json["queueRank"],
    "canManageConsultation": json["canManageConsultation"],
    "cancellation": json["cancellation"] == null ? void 0 : ClinicCancellationFromJSON(json["cancellation"])
  };
}
function OfficeAppointmentToJSON(json) {
  return OfficeAppointmentToJSONTyped(json, false);
}
function OfficeAppointmentToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "clinicId": value["clinicId"],
    "slotId": value["slotId"],
    "source": value["source"],
    "contact": ClinicPatientContactToJSON(value["contact"]),
    "practitioner": AppointmentPractitionerToJSON(value["practitioner"]),
    "startsAt": value["startsAt"],
    "endsAt": value["endsAt"],
    "timezone": value["timezone"],
    "status": value["status"],
    "bookingConfirmedAt": value["bookingConfirmedAt"],
    "checkedInAt": value["checkedInAt"],
    "queueRank": value["queueRank"],
    "canManageConsultation": value["canManageConsultation"],
    "cancellation": ClinicCancellationToJSON(value["cancellation"])
  };
}

// clients/typescript/src/models/ClinicSlotReplacement.ts
var ClinicSlotReplacementSourceEnum = {
  Patient: "patient",
  Office: "office"
};
function instanceOfClinicSlotReplacement(value) {
  if (!("source" in value) || value["source"] === void 0) return false;
  if (!("appointmentId" in value) || value["appointmentId"] === void 0) return false;
  if (!("confirmReplacement" in value) || value["confirmReplacement"] === void 0) return false;
  if (!("confirmPhoneFollowUp" in value) || value["confirmPhoneFollowUp"] === void 0) return false;
  return true;
}
function ClinicSlotReplacementFromJSON(json) {
  return ClinicSlotReplacementFromJSONTyped(json, false);
}
function ClinicSlotReplacementFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "source": json["source"],
    "appointmentId": json["appointmentId"],
    "confirmReplacement": json["confirmReplacement"],
    "confirmPhoneFollowUp": json["confirmPhoneFollowUp"]
  };
}
function ClinicSlotReplacementToJSON(json) {
  return ClinicSlotReplacementToJSONTyped(json, false);
}
function ClinicSlotReplacementToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "source": value["source"],
    "appointmentId": value["appointmentId"],
    "confirmReplacement": value["confirmReplacement"],
    "confirmPhoneFollowUp": value["confirmPhoneFollowUp"]
  };
}

// clients/typescript/src/models/OfficeAppointmentCreate.ts
function instanceOfOfficeAppointmentCreate(value) {
  if (!("slotId" in value) || value["slotId"] === void 0) return false;
  if (!("contact" in value) || value["contact"] === void 0) return false;
  if (!("confirmBooking" in value) || value["confirmBooking"] === void 0) return false;
  if (!("confirmPresent" in value) || value["confirmPresent"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function OfficeAppointmentCreateFromJSON(json) {
  return OfficeAppointmentCreateFromJSONTyped(json, false);
}
function OfficeAppointmentCreateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "slotId": json["slotId"],
    "contact": ClinicPatientContactFromJSON(json["contact"]),
    "confirmBooking": json["confirmBooking"],
    "confirmPresent": json["confirmPresent"],
    "requestId": json["requestId"],
    "replacement": json["replacement"] == null ? void 0 : ClinicSlotReplacementFromJSON(json["replacement"])
  };
}
function OfficeAppointmentCreateToJSON(json) {
  return OfficeAppointmentCreateToJSONTyped(json, false);
}
function OfficeAppointmentCreateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "slotId": value["slotId"],
    "contact": ClinicPatientContactToJSON(value["contact"]),
    "confirmBooking": value["confirmBooking"],
    "confirmPresent": value["confirmPresent"],
    "requestId": value["requestId"],
    "replacement": ClinicSlotReplacementToJSON(value["replacement"])
  };
}

// clients/typescript/src/models/OfficeAppointmentPage.ts
function instanceOfOfficeAppointmentPage(value) {
  if (!("appointments" in value) || value["appointments"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function OfficeAppointmentPageFromJSON(json) {
  return OfficeAppointmentPageFromJSONTyped(json, false);
}
function OfficeAppointmentPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "appointments": json["appointments"].map(OfficeAppointmentFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function OfficeAppointmentPageToJSON(json) {
  return OfficeAppointmentPageToJSONTyped(json, false);
}
function OfficeAppointmentPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "appointments": value["appointments"].map(OfficeAppointmentToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/apis/OfficeAppointmentsApi.ts
var OfficeAppointmentsApi = class extends BaseAPI {
  /**
   * Creates request options for completeOfficeConsultation without sending the request
   */
  async completeOfficeConsultationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling completeOfficeConsultation().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling completeOfficeConsultation().'
      );
    }
    if (requestParameters["consultationComplete"] == null) {
      throw new RequiredError(
        "consultationComplete",
        'Required parameter "consultationComplete" was null or undefined when calling completeOfficeConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/office-appointments/{appointmentId}/consultation/complete`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ConsultationCompleteToJSON(requestParameters["consultationComplete"])
    };
  }
  /**
   * Current assigned practitioner only; retain the first completion record.
   */
  async completeOfficeConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.completeOfficeConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => OfficeAppointmentFromJSON(jsonValue));
  }
  /**
   * Current assigned practitioner only; retain the first completion record.
   */
  async completeOfficeConsultation(requestParameters, initOverrides) {
    const response = await this.completeOfficeConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for confirmOfficeAppointmentArrival without sending the request
   */
  async confirmOfficeAppointmentArrivalRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling confirmOfficeAppointmentArrival().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling confirmOfficeAppointmentArrival().'
      );
    }
    if (requestParameters["checkInConfirmation"] == null) {
      throw new RequiredError(
        "checkInConfirmation",
        'Required parameter "checkInConfirmation" was null or undefined when calling confirmOfficeAppointmentArrival().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/office-appointments/{appointmentId}/arrival`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: CheckInConfirmationToJSON(requestParameters["checkInConfirmation"])
    };
  }
  /**
   * Owner/office assistant matches the supplied phone and confirms physical presence. No patient login or phone OTP is required at reception. Repeats retain the first timestamp.
   */
  async confirmOfficeAppointmentArrivalRaw(requestParameters, initOverrides) {
    const requestOptions = await this.confirmOfficeAppointmentArrivalRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => OfficeAppointmentFromJSON(jsonValue));
  }
  /**
   * Owner/office assistant matches the supplied phone and confirms physical presence. No patient login or phone OTP is required at reception. Repeats retain the first timestamp.
   */
  async confirmOfficeAppointmentArrival(requestParameters, initOverrides) {
    const response = await this.confirmOfficeAppointmentArrivalRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for confirmOfficeAppointmentBooking without sending the request
   */
  async confirmOfficeAppointmentBookingRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling confirmOfficeAppointmentBooking().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling confirmOfficeAppointmentBooking().'
      );
    }
    if (requestParameters["bookingConfirmation"] == null) {
      throw new RequiredError(
        "bookingConfirmation",
        'Required parameter "bookingConfirmation" was null or undefined when calling confirmOfficeAppointmentBooking().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/office-appointments/{appointmentId}/confirmation`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: BookingConfirmationToJSON(requestParameters["bookingConfirmation"])
    };
  }
  /**
   * Owner/office assistant confirms a manual reservation without asserting arrival.
   */
  async confirmOfficeAppointmentBookingRaw(requestParameters, initOverrides) {
    const requestOptions = await this.confirmOfficeAppointmentBookingRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => OfficeAppointmentFromJSON(jsonValue));
  }
  /**
   * Owner/office assistant confirms a manual reservation without asserting arrival.
   */
  async confirmOfficeAppointmentBooking(requestParameters, initOverrides) {
    const response = await this.confirmOfficeAppointmentBookingRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for createOfficeAppointment without sending the request
   */
  async createOfficeAppointmentRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling createOfficeAppointment().'
      );
    }
    if (requestParameters["officeAppointmentCreate"] == null) {
      throw new RequiredError(
        "officeAppointmentCreate",
        'Required parameter "officeAppointmentCreate" was null or undefined when calling createOfficeAppointment().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/office-appointments`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: OfficeAppointmentCreateToJSON(requestParameters["officeAppointmentCreate"])
    };
  }
  /**
   * Current owner/office assistant reserves an existing clinic slot. Explicit same-clinic unarrived replacement is atomic and retains the original cancelled record. Physical presence can be confirmed in this command; no fake authentication account is created.
   */
  async createOfficeAppointmentRaw(requestParameters, initOverrides) {
    const requestOptions = await this.createOfficeAppointmentRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => OfficeAppointmentFromJSON(jsonValue));
  }
  /**
   * Current owner/office assistant reserves an existing clinic slot. Explicit same-clinic unarrived replacement is atomic and retains the original cancelled record. Physical presence can be confirmed in this command; no fake authentication account is created.
   */
  async createOfficeAppointment(requestParameters, initOverrides) {
    const response = await this.createOfficeAppointmentRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getOfficeAppointment without sending the request
   */
  async getOfficeAppointmentRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getOfficeAppointment().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling getOfficeAppointment().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/office-appointments/{appointmentId}`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Reauthorize current clinic access; owner/office staff or the assigned practitioner only.
   */
  async getOfficeAppointmentRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getOfficeAppointmentRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => OfficeAppointmentFromJSON(jsonValue));
  }
  /**
   * Reauthorize current clinic access; owner/office staff or the assigned practitioner only.
   */
  async getOfficeAppointment(requestParameters, initOverrides) {
    const response = await this.getOfficeAppointmentRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for listOfficeAppointments without sending the request
   */
  async listOfficeAppointmentsRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling listOfficeAppointments().'
      );
    }
    const queryParameters = {};
    if (requestParameters["from"] != null) {
      queryParameters["from"] = requestParameters["from"];
    }
    if (requestParameters["until"] != null) {
      queryParameters["until"] = requestParameters["until"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/office-appointments`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Current owner/office staff or assigned practitioner only; current-day default, optional bounded seven-day range.
   */
  async listOfficeAppointmentsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.listOfficeAppointmentsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => OfficeAppointmentPageFromJSON(jsonValue));
  }
  /**
   * Current owner/office staff or assigned practitioner only; current-day default, optional bounded seven-day range.
   */
  async listOfficeAppointments(requestParameters, initOverrides) {
    const response = await this.listOfficeAppointmentsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for rejectOfficeAppointmentBooking without sending the request
   */
  async rejectOfficeAppointmentBookingRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling rejectOfficeAppointmentBooking().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling rejectOfficeAppointmentBooking().'
      );
    }
    if (requestParameters["clinicBookingRejection"] == null) {
      throw new RequiredError(
        "clinicBookingRejection",
        'Required parameter "clinicBookingRejection" was null or undefined when calling rejectOfficeAppointmentBooking().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/office-appointments/{appointmentId}/rejection`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ClinicBookingRejectionToJSON(requestParameters["clinicBookingRejection"])
    };
  }
  /**
   * Owner/office assistant cancels a manual reservation or waiting visit, retains its contact/history and releases the slot. In-progress care cannot be reassigned.
   */
  async rejectOfficeAppointmentBookingRaw(requestParameters, initOverrides) {
    const requestOptions = await this.rejectOfficeAppointmentBookingRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => OfficeAppointmentFromJSON(jsonValue));
  }
  /**
   * Owner/office assistant cancels a manual reservation or waiting visit, retains its contact/history and releases the slot. In-progress care cannot be reassigned.
   */
  async rejectOfficeAppointmentBooking(requestParameters, initOverrides) {
    const response = await this.rejectOfficeAppointmentBookingRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for startOfficeConsultation without sending the request
   */
  async startOfficeConsultationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling startOfficeConsultation().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling startOfficeConsultation().'
      );
    }
    if (requestParameters["consultationStart"] == null) {
      throw new RequiredError(
        "consultationStart",
        'Required parameter "consultationStart" was null or undefined when calling startOfficeConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/office-appointments/{appointmentId}/consultation/start`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ConsultationStartToJSON(requestParameters["consultationStart"])
    };
  }
  /**
   * Current assigned practitioner only, for a confirmed-present clinic visit. Ownership or receptionist role alone does not grant clinical control. Enforce one consultation across registered and office patients.
   */
  async startOfficeConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.startOfficeConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => OfficeAppointmentFromJSON(jsonValue));
  }
  /**
   * Current assigned practitioner only, for a confirmed-present clinic visit. Ownership or receptionist role alone does not grant clinical control. Enforce one consultation across registered and office patients.
   */
  async startOfficeConsultation(requestParameters, initOverrides) {
    const response = await this.startOfficeConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/PlatformAccess.ts
var PlatformAccessRoleEnum = {
  PlatformAdmin: "platform_admin"
};
function instanceOfPlatformAccess(value) {
  if (!("role" in value) || value["role"] === void 0) return false;
  if (value["role"] !== "platform_admin") return false;
  return true;
}
function PlatformAccessFromJSON(json) {
  return PlatformAccessFromJSONTyped(json, false);
}
function PlatformAccessFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "role": json["role"]
  };
}
function PlatformAccessToJSON(json) {
  return PlatformAccessToJSONTyped(json, false);
}
function PlatformAccessToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "role": value["role"]
  };
}

// clients/typescript/src/models/PlatformAuditEntry.ts
var PlatformAuditEntryStatusEnum = {
  Active: "active",
  Paused: "paused"
};
var PlatformAuditEntryReasonEnum = {
  QualityReview: "quality_review",
  OwnerRequest: "owner_request",
  SecurityReview: "security_review",
  Resolved: "resolved"
};
function instanceOfPlatformAuditEntry(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("actorKey" in value) || value["actorKey"] === void 0) return false;
  if (!("status" in value) || value["status"] === void 0) return false;
  if (!("reason" in value) || value["reason"] === void 0) return false;
  if (!("version" in value) || value["version"] === void 0) return false;
  if (!("occurredAt" in value) || value["occurredAt"] === void 0) return false;
  return true;
}
function PlatformAuditEntryFromJSON(json) {
  return PlatformAuditEntryFromJSONTyped(json, false);
}
function PlatformAuditEntryFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "clinicId": json["clinicId"],
    "actorKey": json["actorKey"],
    "status": json["status"],
    "reason": json["reason"],
    "version": json["version"],
    "occurredAt": json["occurredAt"]
  };
}
function PlatformAuditEntryToJSON(json) {
  return PlatformAuditEntryToJSONTyped(json, false);
}
function PlatformAuditEntryToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "clinicId": value["clinicId"],
    "actorKey": value["actorKey"],
    "status": value["status"],
    "reason": value["reason"],
    "version": value["version"],
    "occurredAt": value["occurredAt"]
  };
}

// clients/typescript/src/models/PlatformAuditPage.ts
function instanceOfPlatformAuditPage(value) {
  if (!("entries" in value) || value["entries"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function PlatformAuditPageFromJSON(json) {
  return PlatformAuditPageFromJSONTyped(json, false);
}
function PlatformAuditPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "entries": json["entries"].map(PlatformAuditEntryFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function PlatformAuditPageToJSON(json) {
  return PlatformAuditPageToJSONTyped(json, false);
}
function PlatformAuditPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "entries": value["entries"].map(PlatformAuditEntryToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/models/PlatformClinic.ts
var PlatformClinicModerationStatusEnum = {
  Active: "active",
  Paused: "paused"
};
function instanceOfPlatformClinic(value) {
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("slug" in value) || value["slug"] === void 0) return false;
  if (!("timezone" in value) || value["timezone"] === void 0) return false;
  if (!("published" in value) || value["published"] === void 0) return false;
  if (!("moderationStatus" in value) || value["moderationStatus"] === void 0) return false;
  if (!("moderationVersion" in value) || value["moderationVersion"] === void 0) return false;
  return true;
}
function PlatformClinicFromJSON(json) {
  return PlatformClinicFromJSONTyped(json, false);
}
function PlatformClinicFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicId": json["clinicId"],
    "name": json["name"],
    "slug": json["slug"],
    "timezone": json["timezone"],
    "published": json["published"],
    "moderationStatus": json["moderationStatus"],
    "moderationVersion": json["moderationVersion"]
  };
}
function PlatformClinicToJSON(json) {
  return PlatformClinicToJSONTyped(json, false);
}
function PlatformClinicToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicId": value["clinicId"],
    "name": value["name"],
    "slug": value["slug"],
    "timezone": value["timezone"],
    "published": value["published"],
    "moderationStatus": value["moderationStatus"],
    "moderationVersion": value["moderationVersion"]
  };
}

// clients/typescript/src/models/PlatformClinicPage.ts
function instanceOfPlatformClinicPage(value) {
  if (!("clinics" in value) || value["clinics"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function PlatformClinicPageFromJSON(json) {
  return PlatformClinicPageFromJSONTyped(json, false);
}
function PlatformClinicPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinics": json["clinics"].map(PlatformClinicFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function PlatformClinicPageToJSON(json) {
  return PlatformClinicPageToJSONTyped(json, false);
}
function PlatformClinicPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinics": value["clinics"].map(PlatformClinicToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/models/PlatformModerationUpdate.ts
var PlatformModerationUpdateStatusEnum = {
  Active: "active",
  Paused: "paused"
};
var PlatformModerationUpdateReasonEnum = {
  QualityReview: "quality_review",
  OwnerRequest: "owner_request",
  SecurityReview: "security_review",
  Resolved: "resolved"
};
function instanceOfPlatformModerationUpdate(value) {
  if (!("status" in value) || value["status"] === void 0) return false;
  if (!("reason" in value) || value["reason"] === void 0) return false;
  if (!("expectedVersion" in value) || value["expectedVersion"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function PlatformModerationUpdateFromJSON(json) {
  return PlatformModerationUpdateFromJSONTyped(json, false);
}
function PlatformModerationUpdateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "status": json["status"],
    "reason": json["reason"],
    "expectedVersion": json["expectedVersion"],
    "requestId": json["requestId"]
  };
}
function PlatformModerationUpdateToJSON(json) {
  return PlatformModerationUpdateToJSONTyped(json, false);
}
function PlatformModerationUpdateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "status": value["status"],
    "reason": value["reason"],
    "expectedVersion": value["expectedVersion"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/PlatformOverview.ts
function instanceOfPlatformOverview(value) {
  if (!("registeredAccounts" in value) || value["registeredAccounts"] === void 0) return false;
  if (!("clinics" in value) || value["clinics"] === void 0) return false;
  if (!("publishedClinics" in value) || value["publishedClinics"] === void 0) return false;
  if (!("pausedClinics" in value) || value["pausedClinics"] === void 0) return false;
  if (!("scheduledAppointments" in value) || value["scheduledAppointments"] === void 0) return false;
  if (!("checkedInAppointments" in value) || value["checkedInAppointments"] === void 0) return false;
  if (!("usageEventsLast24Hours" in value) || value["usageEventsLast24Hours"] === void 0) return false;
  if (!("generatedAt" in value) || value["generatedAt"] === void 0) return false;
  return true;
}
function PlatformOverviewFromJSON(json) {
  return PlatformOverviewFromJSONTyped(json, false);
}
function PlatformOverviewFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "registeredAccounts": json["registeredAccounts"],
    "clinics": json["clinics"],
    "publishedClinics": json["publishedClinics"],
    "pausedClinics": json["pausedClinics"],
    "scheduledAppointments": json["scheduledAppointments"],
    "checkedInAppointments": json["checkedInAppointments"],
    "usageEventsLast24Hours": json["usageEventsLast24Hours"],
    "generatedAt": json["generatedAt"]
  };
}
function PlatformOverviewToJSON(json) {
  return PlatformOverviewToJSONTyped(json, false);
}
function PlatformOverviewToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "registeredAccounts": value["registeredAccounts"],
    "clinics": value["clinics"],
    "publishedClinics": value["publishedClinics"],
    "pausedClinics": value["pausedClinics"],
    "scheduledAppointments": value["scheduledAppointments"],
    "checkedInAppointments": value["checkedInAppointments"],
    "usageEventsLast24Hours": value["usageEventsLast24Hours"],
    "generatedAt": value["generatedAt"]
  };
}

// clients/typescript/src/apis/PlatformApi.ts
var PlatformApi = class extends BaseAPI {
  /**
   * Creates request options for getPlatformAccess without sending the request
   */
  async getPlatformAccessRequestOpts() {
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/platform/access`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Platform permission is granted only by a server-configured allowlist of live verified Firebase UIDs. Clinic ownership, email addresses and client claims do not grant this permission. Missing or revoked permission returns 403, never platform data.
   */
  async getPlatformAccessRaw(initOverrides) {
    const requestOptions = await this.getPlatformAccessRequestOpts();
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PlatformAccessFromJSON(jsonValue));
  }
  /**
   * Platform permission is granted only by a server-configured allowlist of live verified Firebase UIDs. Clinic ownership, email addresses and client claims do not grant this permission. Missing or revoked permission returns 403, never platform data.
   */
  async getPlatformAccess(initOverrides) {
    const response = await this.getPlatformAccessRaw(initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getPlatformAudit without sending the request
   */
  async getPlatformAuditRequestOpts(requestParameters) {
    const queryParameters = {};
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/platform/audit`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Private append-only moderation history, ascending by audit ID. Actor keys are server-generated pseudonyms; Firebase UIDs, emails, tokens and raw request data are never returned.
   */
  async getPlatformAuditRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getPlatformAuditRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PlatformAuditPageFromJSON(jsonValue));
  }
  /**
   * Private append-only moderation history, ascending by audit ID. Actor keys are server-generated pseudonyms; Firebase UIDs, emails, tokens and raw request data are never returned.
   */
  async getPlatformAudit(requestParameters = {}, initOverrides) {
    const response = await this.getPlatformAuditRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getPlatformClinics without sending the request
   */
  async getPlatformClinicsRequestOpts(requestParameters) {
    const queryParameters = {};
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/platform/clinics`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   */
  async getPlatformClinicsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getPlatformClinicsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PlatformClinicPageFromJSON(jsonValue));
  }
  /**
   */
  async getPlatformClinics(requestParameters = {}, initOverrides) {
    const response = await this.getPlatformClinicsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getPlatformOverview without sending the request
   */
  async getPlatformOverviewRequestOpts() {
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/platform/overview`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Aggregate operational counts only. No patient contacts, clinical records or provider credentials.
   */
  async getPlatformOverviewRaw(initOverrides) {
    const requestOptions = await this.getPlatformOverviewRequestOpts();
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PlatformOverviewFromJSON(jsonValue));
  }
  /**
   * Aggregate operational counts only. No patient contacts, clinical records or provider credentials.
   */
  async getPlatformOverview(initOverrides) {
    const response = await this.getPlatformOverviewRaw(initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for updatePlatformClinicModeration without sending the request
   */
  async updatePlatformClinicModerationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling updatePlatformClinicModeration().'
      );
    }
    if (requestParameters["platformModerationUpdate"] == null) {
      throw new RequiredError(
        "platformModerationUpdate",
        'Required parameter "platformModerationUpdate" was null or undefined when calling updatePlatformClinicModeration().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/platform/clinics/{clinicId}/moderation`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "PATCH",
      headers: headerParameters,
      query: queryParameters,
      body: PlatformModerationUpdateToJSON(requestParameters["platformModerationUpdate"])
    };
  }
  /**
   * Atomically change directory and new-booking eligibility with an audit entry. Pausing hides public directory/availability and prevents new bookings; existing appointment access, cancellation and clinic care continue. Clinic owners cannot override a platform pause. Version mismatch returns 409. An identical requestId replay returns the original result; reusing it with different input returns 409. No arbitrary text or client actor identity is accepted.
   */
  async updatePlatformClinicModerationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.updatePlatformClinicModerationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PlatformClinicFromJSON(jsonValue));
  }
  /**
   * Atomically change directory and new-booking eligibility with an audit entry. Pausing hides public directory/availability and prevents new bookings; existing appointment access, cancellation and clinic care continue. Clinic owners cannot override a platform pause. Version mismatch returns 409. An identical requestId replay returns the original result; reusing it with different input returns 409. No arbitrary text or client actor identity is accepted.
   */
  async updatePlatformClinicModeration(requestParameters, initOverrides) {
    const response = await this.updatePlatformClinicModerationRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/AndroidPushRegistration.ts
var AndroidPushRegistrationLanguageEnum = {
  En: "en",
  Ar: "ar"
};
function instanceOfAndroidPushRegistration(value) {
  if (!("installationId" in value) || value["installationId"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  if (!("expectedVersion" in value) || value["expectedVersion"] === void 0) return false;
  if (!("confirmPermission" in value) || value["confirmPermission"] === void 0) return false;
  if (!("language" in value) || value["language"] === void 0) return false;
  if (!("token" in value) || value["token"] === void 0) return false;
  return true;
}
function AndroidPushRegistrationFromJSON(json) {
  return AndroidPushRegistrationFromJSONTyped(json, false);
}
function AndroidPushRegistrationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "installationId": json["installationId"],
    "requestId": json["requestId"],
    "expectedVersion": json["expectedVersion"],
    "confirmPermission": json["confirmPermission"],
    "language": json["language"],
    "token": json["token"]
  };
}
function AndroidPushRegistrationToJSON(json) {
  return AndroidPushRegistrationToJSONTyped(json, false);
}
function AndroidPushRegistrationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "installationId": value["installationId"],
    "requestId": value["requestId"],
    "expectedVersion": value["expectedVersion"],
    "confirmPermission": value["confirmPermission"],
    "language": value["language"],
    "token": value["token"]
  };
}

// clients/typescript/src/models/PushConfiguration.ts
function instanceOfPushConfiguration(value) {
  if (!("webAvailable" in value) || value["webAvailable"] === void 0) return false;
  if (!("androidAvailable" in value) || value["androidAvailable"] === void 0) return false;
  if (!("vapidPublicKey" in value) || value["vapidPublicKey"] === void 0) return false;
  return true;
}
function PushConfigurationFromJSON(json) {
  return PushConfigurationFromJSONTyped(json, false);
}
function PushConfigurationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "webAvailable": json["webAvailable"],
    "androidAvailable": json["androidAvailable"],
    "vapidPublicKey": json["vapidPublicKey"]
  };
}
function PushConfigurationToJSON(json) {
  return PushConfigurationToJSONTyped(json, false);
}
function PushConfigurationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "webAvailable": value["webAvailable"],
    "androidAvailable": value["androidAvailable"],
    "vapidPublicKey": value["vapidPublicKey"]
  };
}

// clients/typescript/src/models/PushDisable.ts
function instanceOfPushDisable(value) {
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  if (!("expectedVersion" in value) || value["expectedVersion"] === void 0) return false;
  if (!("confirmDisable" in value) || value["confirmDisable"] === void 0) return false;
  return true;
}
function PushDisableFromJSON(json) {
  return PushDisableFromJSONTyped(json, false);
}
function PushDisableFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "requestId": json["requestId"],
    "expectedVersion": json["expectedVersion"],
    "confirmDisable": json["confirmDisable"]
  };
}
function PushDisableToJSON(json) {
  return PushDisableToJSONTyped(json, false);
}
function PushDisableToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "requestId": value["requestId"],
    "expectedVersion": value["expectedVersion"],
    "confirmDisable": value["confirmDisable"]
  };
}

// clients/typescript/src/models/PushInstallation.ts
var PushInstallationTransportEnum = {
  Webpush: "webpush",
  Fcm: "fcm"
};
var PushInstallationLanguageEnum = {
  En: "en",
  Ar: "ar"
};
function instanceOfPushInstallation(value) {
  if (!("installationId" in value) || value["installationId"] === void 0) return false;
  if (!("version" in value) || value["version"] === void 0) return false;
  if (!("enabled" in value) || value["enabled"] === void 0) return false;
  if (!("transport" in value) || value["transport"] === void 0) return false;
  if (!("language" in value) || value["language"] === void 0) return false;
  if (!("updatedAt" in value) || value["updatedAt"] === void 0) return false;
  return true;
}
function PushInstallationFromJSON(json) {
  return PushInstallationFromJSONTyped(json, false);
}
function PushInstallationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "installationId": json["installationId"],
    "version": json["version"],
    "enabled": json["enabled"],
    "transport": json["transport"],
    "language": json["language"],
    "updatedAt": json["updatedAt"]
  };
}
function PushInstallationToJSON(json) {
  return PushInstallationToJSONTyped(json, false);
}
function PushInstallationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "installationId": value["installationId"],
    "version": value["version"],
    "enabled": value["enabled"],
    "transport": value["transport"],
    "language": value["language"],
    "updatedAt": value["updatedAt"]
  };
}

// clients/typescript/src/models/PushTest.ts
function instanceOfPushTest(value) {
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  if (!("confirmTest" in value) || value["confirmTest"] === void 0) return false;
  return true;
}
function PushTestFromJSON(json) {
  return PushTestFromJSONTyped(json, false);
}
function PushTestFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "requestId": json["requestId"],
    "confirmTest": json["confirmTest"]
  };
}
function PushTestToJSON(json) {
  return PushTestToJSONTyped(json, false);
}
function PushTestToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "requestId": value["requestId"],
    "confirmTest": value["confirmTest"]
  };
}

// clients/typescript/src/models/PushTestReceipt.ts
function instanceOfPushTestReceipt(value) {
  if (!("queued" in value) || value["queued"] === void 0) return false;
  return true;
}
function PushTestReceiptFromJSON(json) {
  return PushTestReceiptFromJSONTyped(json, false);
}
function PushTestReceiptFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "queued": json["queued"]
  };
}
function PushTestReceiptToJSON(json) {
  return PushTestReceiptToJSONTyped(json, false);
}
function PushTestReceiptToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "queued": value["queued"]
  };
}

// clients/typescript/src/models/WebPushRegistration.ts
var WebPushRegistrationLanguageEnum = {
  En: "en",
  Ar: "ar"
};
function instanceOfWebPushRegistration(value) {
  if (!("installationId" in value) || value["installationId"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  if (!("expectedVersion" in value) || value["expectedVersion"] === void 0) return false;
  if (!("confirmPermission" in value) || value["confirmPermission"] === void 0) return false;
  if (!("language" in value) || value["language"] === void 0) return false;
  if (!("endpoint" in value) || value["endpoint"] === void 0) return false;
  if (!("p256dh" in value) || value["p256dh"] === void 0) return false;
  if (!("auth" in value) || value["auth"] === void 0) return false;
  return true;
}
function WebPushRegistrationFromJSON(json) {
  return WebPushRegistrationFromJSONTyped(json, false);
}
function WebPushRegistrationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "installationId": json["installationId"],
    "requestId": json["requestId"],
    "expectedVersion": json["expectedVersion"],
    "confirmPermission": json["confirmPermission"],
    "language": json["language"],
    "endpoint": json["endpoint"],
    "p256dh": json["p256dh"],
    "auth": json["auth"]
  };
}
function WebPushRegistrationToJSON(json) {
  return WebPushRegistrationToJSONTyped(json, false);
}
function WebPushRegistrationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "installationId": value["installationId"],
    "requestId": value["requestId"],
    "expectedVersion": value["expectedVersion"],
    "confirmPermission": value["confirmPermission"],
    "language": value["language"],
    "endpoint": value["endpoint"],
    "p256dh": value["p256dh"],
    "auth": value["auth"]
  };
}

// clients/typescript/src/apis/PushApi.ts
var PushApi = class extends BaseAPI {
  /**
   * Creates request options for disableMyPushInstallation without sending the request
   */
  async disableMyPushInstallationRequestOpts(requestParameters) {
    if (requestParameters["installationId"] == null) {
      throw new RequiredError(
        "installationId",
        'Required parameter "installationId" was null or undefined when calling disableMyPushInstallation().'
      );
    }
    if (requestParameters["pushDisable"] == null) {
      throw new RequiredError(
        "pushDisable",
        'Required parameter "pushDisable" was null or undefined when calling disableMyPushInstallation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/push/installations/{installationId}`;
    urlPath = urlPath.replace("{installationId}", encodeURIComponent(String(requestParameters["installationId"])));
    return {
      path: urlPath,
      method: "DELETE",
      headers: headerParameters,
      query: queryParameters,
      body: PushDisableToJSON(requestParameters["pushDisable"])
    };
  }
  /**
   * Disable using a version-bound explicit command. Clients also remove their OS subscription/token on logout.
   */
  async disableMyPushInstallationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.disableMyPushInstallationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PushInstallationFromJSON(jsonValue));
  }
  /**
   * Disable using a version-bound explicit command. Clients also remove their OS subscription/token on logout.
   */
  async disableMyPushInstallation(requestParameters, initOverrides) {
    const response = await this.disableMyPushInstallationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getMyPushInstallation without sending the request
   */
  async getMyPushInstallationRequestOpts(requestParameters) {
    if (requestParameters["installationId"] == null) {
      throw new RequiredError(
        "installationId",
        'Required parameter "installationId" was null or undefined when calling getMyPushInstallation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/push/installations/{installationId}`;
    urlPath = urlPath.replace("{installationId}", encodeURIComponent(String(requestParameters["installationId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Read only this identity-scoped installation projection.
   */
  async getMyPushInstallationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getMyPushInstallationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PushInstallationFromJSON(jsonValue));
  }
  /**
   * Read only this identity-scoped installation projection.
   */
  async getMyPushInstallation(requestParameters, initOverrides) {
    const response = await this.getMyPushInstallationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getPushConfiguration without sending the request
   */
  async getPushConfigurationRequestOpts() {
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/push/configuration`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Read supported push capabilities; no private provider credentials are returned.
   */
  async getPushConfigurationRaw(initOverrides) {
    const requestOptions = await this.getPushConfigurationRequestOpts();
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PushConfigurationFromJSON(jsonValue));
  }
  /**
   * Read supported push capabilities; no private provider credentials are returned.
   */
  async getPushConfiguration(initOverrides) {
    const response = await this.getPushConfigurationRaw(initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for registerAndroidPush without sending the request
   */
  async registerAndroidPushRequestOpts(requestParameters) {
    if (requestParameters["androidPushRegistration"] == null) {
      throw new RequiredError(
        "androidPushRegistration",
        'Required parameter "androidPushRegistration" was null or undefined when calling registerAndroidPush().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/push/android`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: AndroidPushRegistrationToJSON(requestParameters["androidPushRegistration"])
    };
  }
  /**
   * Register a native Android delivery token after permission; no public iOS native delivery is implied.
   */
  async registerAndroidPushRaw(requestParameters, initOverrides) {
    const requestOptions = await this.registerAndroidPushRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PushInstallationFromJSON(jsonValue));
  }
  /**
   * Register a native Android delivery token after permission; no public iOS native delivery is implied.
   */
  async registerAndroidPush(requestParameters, initOverrides) {
    const response = await this.registerAndroidPushRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for registerWebPush without sending the request
   */
  async registerWebPushRequestOpts(requestParameters) {
    if (requestParameters["webPushRegistration"] == null) {
      throw new RequiredError(
        "webPushRegistration",
        'Required parameter "webPushRegistration" was null or undefined when calling registerWebPush().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/push/web`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: WebPushRegistrationToJSON(requestParameters["webPushRegistration"])
    };
  }
  /**
   * Register after explicit OS/browser notification permission. Encrypted delivery keys remain server-side.
   */
  async registerWebPushRaw(requestParameters, initOverrides) {
    const requestOptions = await this.registerWebPushRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PushInstallationFromJSON(jsonValue));
  }
  /**
   * Register after explicit OS/browser notification permission. Encrypted delivery keys remain server-side.
   */
  async registerWebPush(requestParameters, initOverrides) {
    const response = await this.registerWebPushRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for testMyPushInstallation without sending the request
   */
  async testMyPushInstallationRequestOpts(requestParameters) {
    if (requestParameters["installationId"] == null) {
      throw new RequiredError(
        "installationId",
        'Required parameter "installationId" was null or undefined when calling testMyPushInstallation().'
      );
    }
    if (requestParameters["pushTest"] == null) {
      throw new RequiredError(
        "pushTest",
        'Required parameter "pushTest" was null or undefined when calling testMyPushInstallation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/push/installations/{installationId}/test`;
    urlPath = urlPath.replace("{installationId}", encodeURIComponent(String(requestParameters["installationId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: PushTestToJSON(requestParameters["pushTest"])
    };
  }
  /**
   * Queue one rate-limited generic self-test; queued does not mean delivered.
   */
  async testMyPushInstallationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.testMyPushInstallationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => PushTestReceiptFromJSON(jsonValue));
  }
  /**
   * Queue one rate-limited generic self-test; queued does not mean delivered.
   */
  async testMyPushInstallation(requestParameters, initOverrides) {
    const response = await this.testMyPushInstallationRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/ClinicQueue.ts
var ClinicQueueRefreshAfterSecondsEnum = {
  NUMBER_15: 15
};
var ClinicQueuePolicyEnum = {
  Arrival: "arrival",
  Managed: "managed"
};
function instanceOfClinicQueue(value) {
  if (!("clinicDay" in value) || value["clinicDay"] === void 0) return false;
  if (!("waiting" in value) || value["waiting"] === void 0) return false;
  if (!("inConsultation" in value) || value["inConsultation"] === void 0) return false;
  if (!("generatedAt" in value) || value["generatedAt"] === void 0) return false;
  if (!("refreshAfterSeconds" in value) || value["refreshAfterSeconds"] === void 0) return false;
  if (value["refreshAfterSeconds"] !== 15) return false;
  return true;
}
function ClinicQueueFromJSON(json) {
  return ClinicQueueFromJSONTyped(json, false);
}
function ClinicQueueFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicDay": json["clinicDay"],
    "waiting": json["waiting"],
    "inConsultation": json["inConsultation"],
    "generatedAt": json["generatedAt"],
    "refreshAfterSeconds": json["refreshAfterSeconds"],
    "policy": json["policy"] == null ? void 0 : json["policy"]
  };
}
function ClinicQueueToJSON(json) {
  return ClinicQueueToJSONTyped(json, false);
}
function ClinicQueueToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicDay": value["clinicDay"],
    "waiting": value["waiting"],
    "inConsultation": value["inConsultation"],
    "generatedAt": value["generatedAt"],
    "refreshAfterSeconds": value["refreshAfterSeconds"],
    "policy": value["policy"]
  };
}

// clients/typescript/src/models/MyAppointmentQueue.ts
var MyAppointmentQueueStatusEnum = {
  Scheduled: "scheduled",
  CheckedIn: "checked_in",
  InConsultation: "in_consultation",
  Completed: "completed",
  Cancelled: "cancelled",
  NoShow: "no_show"
};
function instanceOfMyAppointmentQueue(value) {
  if (!("queue" in value) || value["queue"] === void 0) return false;
  if (!("status" in value) || value["status"] === void 0) return false;
  if (!("position" in value) || value["position"] === void 0) return false;
  if (!("practitionerAvailable" in value) || value["practitionerAvailable"] === void 0) return false;
  if (!("clinicianInConsultation" in value) || value["clinicianInConsultation"] === void 0) return false;
  if (!("isCurrentClinicDay" in value) || value["isCurrentClinicDay"] === void 0) return false;
  return true;
}
function MyAppointmentQueueFromJSON(json) {
  return MyAppointmentQueueFromJSONTyped(json, false);
}
function MyAppointmentQueueFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "queue": ClinicQueueFromJSON(json["queue"]),
    "status": json["status"],
    "position": json["position"],
    "practitionerAvailable": json["practitionerAvailable"],
    "clinicianInConsultation": json["clinicianInConsultation"],
    "isCurrentClinicDay": json["isCurrentClinicDay"]
  };
}
function MyAppointmentQueueToJSON(json) {
  return MyAppointmentQueueToJSONTyped(json, false);
}
function MyAppointmentQueueToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "queue": ClinicQueueToJSON(value["queue"]),
    "status": value["status"],
    "position": value["position"],
    "practitionerAvailable": value["practitionerAvailable"],
    "clinicianInConsultation": value["clinicianInConsultation"],
    "isCurrentClinicDay": value["isCurrentClinicDay"]
  };
}

// clients/typescript/src/models/StaffClinicQueue.ts
var StaffClinicQueueQueuePolicyEnum = {
  Arrival: "arrival",
  Managed: "managed"
};
function instanceOfStaffClinicQueue(value) {
  if (!("queue" in value) || value["queue"] === void 0) return false;
  if (!("arrivalRequests" in value) || value["arrivalRequests"] === void 0) return false;
  if (!("appointments" in value) || value["appointments"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function StaffClinicQueueFromJSON(json) {
  return StaffClinicQueueFromJSONTyped(json, false);
}
function StaffClinicQueueFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "queue": ClinicQueueFromJSON(json["queue"]),
    "arrivalRequests": json["arrivalRequests"],
    "appointments": json["appointments"].map(StaffAppointmentFromJSON),
    "nextAfter": json["nextAfter"],
    "officeAppointments": json["officeAppointments"] == null ? void 0 : json["officeAppointments"].map(OfficeAppointmentFromJSON),
    "queuePolicy": json["queuePolicy"] == null ? void 0 : json["queuePolicy"],
    "queueRevision": json["queueRevision"] == null ? void 0 : json["queueRevision"]
  };
}
function StaffClinicQueueToJSON(json) {
  return StaffClinicQueueToJSONTyped(json, false);
}
function StaffClinicQueueToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "queue": ClinicQueueToJSON(value["queue"]),
    "arrivalRequests": value["arrivalRequests"],
    "appointments": value["appointments"].map(StaffAppointmentToJSON),
    "nextAfter": value["nextAfter"],
    "officeAppointments": value["officeAppointments"] == null ? void 0 : value["officeAppointments"].map(OfficeAppointmentToJSON),
    "queuePolicy": value["queuePolicy"],
    "queueRevision": value["queueRevision"]
  };
}

// clients/typescript/src/apis/QueueApi.ts
var QueueApi = class extends BaseAPI {
  /**
   * Creates request options for getMyAppointmentQueue without sending the request
   */
  async getMyAppointmentQueueRequestOpts(requestParameters) {
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling getMyAppointmentQueue().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/appointments/{appointmentId}/queue`;
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Live-verified patient ownership is required. Existing care remains available after publication withdrawal or platform pause. A position exists only while physically checked-in today for a current practitioner. Order is first check-in timestamp then appointment ID within this clinician\'s clinic-local-day queue; it does not promise an appointment time or expose anyone else\'s identity.
   */
  async getMyAppointmentQueueRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getMyAppointmentQueueRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => MyAppointmentQueueFromJSON(jsonValue));
  }
  /**
   * Live-verified patient ownership is required. Existing care remains available after publication withdrawal or platform pause. A position exists only while physically checked-in today for a current practitioner. Order is first check-in timestamp then appointment ID within this clinician\'s clinic-local-day queue; it does not promise an appointment time or expose anyone else\'s identity.
   */
  async getMyAppointmentQueue(requestParameters, initOverrides) {
    const response = await this.getMyAppointmentQueueRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getPublicClinicQueue without sending the request
   */
  async getPublicClinicQueueRequestOpts(requestParameters) {
    if (requestParameters["slug"] == null) {
      throw new RequiredError(
        "slug",
        'Required parameter "slug" was null or undefined when calling getPublicClinicQueue().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    let urlPath = `/directory/{slug}/queue`;
    urlPath = urlPath.replace("{slug}", encodeURIComponent(String(requestParameters["slug"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Current clinic-local-day physical waiting/in-consultation totals for an active owner-published clinic. No patient names, identifiers, contact details, booking lists or individual tickets are exposed. Withdrawn/platform-paused clinics return404. No Firebase guest session is created.
   */
  async getPublicClinicQueueRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getPublicClinicQueueRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ClinicQueueFromJSON(jsonValue));
  }
  /**
   * Current clinic-local-day physical waiting/in-consultation totals for an active owner-published clinic. No patient names, identifiers, contact details, booking lists or individual tickets are exposed. Withdrawn/platform-paused clinics return404. No Firebase guest session is created.
   */
  async getPublicClinicQueue(requestParameters, initOverrides) {
    const response = await this.getPublicClinicQueueRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getStaffClinicQueue without sending the request
   */
  async getStaffClinicQueueRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getStaffClinicQueue().'
      );
    }
    const queryParameters = {};
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/queue`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Private live physical presence view. Current clinic owners/receptionists see current-day arrival requests awaiting reception, checked-in patients and every ongoing consultation, including overnight sessions; other practitioners see only their assigned patients. Counts are clinic-wide. Each page\'s counts and contact rows share one database snapshot; live role/identity revocation discards the response. Owner withdrawal/platform pause does not remove existing staff care access. In-consultation rows sort first, then checked-in patients, then unconfirmed arrival requests. Within each group use first check-in/arrival-request timestamp (known start/scheduled time only as a legacy ordering fallback), then appointment ID. No historical timestamp is fabricated. The continuation is opaque and private; never put it in browser navigation or analytics.
   */
  async getStaffClinicQueueRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getStaffClinicQueueRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffClinicQueueFromJSON(jsonValue));
  }
  /**
   * Private live physical presence view. Current clinic owners/receptionists see current-day arrival requests awaiting reception, checked-in patients and every ongoing consultation, including overnight sessions; other practitioners see only their assigned patients. Counts are clinic-wide. Each page\'s counts and contact rows share one database snapshot; live role/identity revocation discards the response. Owner withdrawal/platform pause does not remove existing staff care access. In-consultation rows sort first, then checked-in patients, then unconfirmed arrival requests. Within each group use first check-in/arrival-request timestamp (known start/scheduled time only as a legacy ordering fallback), then appointment ID. No historical timestamp is fabricated. The continuation is opaque and private; never put it in browser navigation or analytics.
   */
  async getStaffClinicQueue(requestParameters, initOverrides) {
    const response = await this.getStaffClinicQueueRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/BookingPhoneLookup.ts
function instanceOfBookingPhoneLookup(value) {
  if (!("phone" in value) || value["phone"] === void 0) return false;
  return true;
}
function BookingPhoneLookupFromJSON(json) {
  return BookingPhoneLookupFromJSONTyped(json, false);
}
function BookingPhoneLookupFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "phone": json["phone"]
  };
}
function BookingPhoneLookupToJSON(json) {
  return BookingPhoneLookupToJSONTyped(json, false);
}
function BookingPhoneLookupToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "phone": value["phone"]
  };
}

// clients/typescript/src/models/ClinicBookingLookup.ts
function instanceOfClinicBookingLookup(value) {
  if (!("appointments" in value) || value["appointments"] === void 0) return false;
  if (!("officeAppointments" in value) || value["officeAppointments"] === void 0) return false;
  if (!("truncated" in value) || value["truncated"] === void 0) return false;
  return true;
}
function ClinicBookingLookupFromJSON(json) {
  return ClinicBookingLookupFromJSONTyped(json, false);
}
function ClinicBookingLookupFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "appointments": json["appointments"].map(StaffAppointmentFromJSON),
    "officeAppointments": json["officeAppointments"].map(OfficeAppointmentFromJSON),
    "truncated": json["truncated"]
  };
}
function ClinicBookingLookupToJSON(json) {
  return ClinicBookingLookupToJSONTyped(json, false);
}
function ClinicBookingLookupToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "appointments": value["appointments"].map(StaffAppointmentToJSON),
    "officeAppointments": value["officeAppointments"].map(OfficeAppointmentToJSON),
    "truncated": value["truncated"]
  };
}

// clients/typescript/src/models/ClinicQueueMoveNext.ts
var ClinicQueueMoveNextSourceEnum = {
  Patient: "patient",
  Office: "office"
};
function instanceOfClinicQueueMoveNext(value) {
  if (!("source" in value) || value["source"] === void 0) return false;
  if (!("appointmentId" in value) || value["appointmentId"] === void 0) return false;
  if (!("expectedRevision" in value) || value["expectedRevision"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function ClinicQueueMoveNextFromJSON(json) {
  return ClinicQueueMoveNextFromJSONTyped(json, false);
}
function ClinicQueueMoveNextFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "source": json["source"],
    "appointmentId": json["appointmentId"],
    "expectedRevision": json["expectedRevision"],
    "requestId": json["requestId"]
  };
}
function ClinicQueueMoveNextToJSON(json) {
  return ClinicQueueMoveNextToJSONTyped(json, false);
}
function ClinicQueueMoveNextToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "source": value["source"],
    "appointmentId": value["appointmentId"],
    "expectedRevision": value["expectedRevision"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/ClinicQueueSettings.ts
var ClinicQueueSettingsPolicyEnum = {
  Arrival: "arrival",
  Managed: "managed"
};
function instanceOfClinicQueueSettings(value) {
  if (!("policy" in value) || value["policy"] === void 0) return false;
  if (!("revision" in value) || value["revision"] === void 0) return false;
  if (!("canEdit" in value) || value["canEdit"] === void 0) return false;
  return true;
}
function ClinicQueueSettingsFromJSON(json) {
  return ClinicQueueSettingsFromJSONTyped(json, false);
}
function ClinicQueueSettingsFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "policy": json["policy"],
    "revision": json["revision"],
    "canEdit": json["canEdit"]
  };
}
function ClinicQueueSettingsToJSON(json) {
  return ClinicQueueSettingsToJSONTyped(json, false);
}
function ClinicQueueSettingsToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "policy": value["policy"],
    "revision": value["revision"],
    "canEdit": value["canEdit"]
  };
}

// clients/typescript/src/models/ClinicQueueUpdate.ts
var ClinicQueueUpdatePolicyEnum = {
  Arrival: "arrival",
  Managed: "managed"
};
function instanceOfClinicQueueUpdate(value) {
  if (!("policy" in value) || value["policy"] === void 0) return false;
  if (!("expectedRevision" in value) || value["expectedRevision"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function ClinicQueueUpdateFromJSON(json) {
  return ClinicQueueUpdateFromJSONTyped(json, false);
}
function ClinicQueueUpdateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "policy": json["policy"],
    "expectedRevision": json["expectedRevision"],
    "requestId": json["requestId"]
  };
}
function ClinicQueueUpdateToJSON(json) {
  return ClinicQueueUpdateToJSONTyped(json, false);
}
function ClinicQueueUpdateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "policy": value["policy"],
    "expectedRevision": value["expectedRevision"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/StaffAppointmentPage.ts
function instanceOfStaffAppointmentPage(value) {
  if (!("appointments" in value) || value["appointments"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function StaffAppointmentPageFromJSON(json) {
  return StaffAppointmentPageFromJSONTyped(json, false);
}
function StaffAppointmentPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "appointments": json["appointments"].map(StaffAppointmentFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function StaffAppointmentPageToJSON(json) {
  return StaffAppointmentPageToJSONTyped(json, false);
}
function StaffAppointmentPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "appointments": value["appointments"].map(StaffAppointmentToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/apis/ReceptionApi.ts
var ReceptionApi = class extends BaseAPI {
  /**
   * Creates request options for confirmAppointmentCheckIn without sending the request
   */
  async confirmAppointmentCheckInRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling confirmAppointmentCheckIn().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling confirmAppointmentCheckIn().'
      );
    }
    if (requestParameters["checkInConfirmation"] == null) {
      throw new RequiredError(
        "checkInConfirmation",
        'Required parameter "checkInConfirmation" was null or undefined when calling confirmAppointmentCheckIn().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/{appointmentId}/check-in`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: CheckInConfirmationToJSON(requestParameters["checkInConfirmation"])
    };
  }
  /**
   * Receptionist or owner confirms physical patient presence on the appointment\'s clinic-local day. A prior patient arrival request is helpful but not required. Only scheduled clinic appointments can become checked_in. Repeating check-in keeps the first timestamp. The write rechecks staff membership, patient revocation and practitioner assignment. Clients never submit patient identity, workflow status or check-in timestamps. Video admission is separate.
   */
  async confirmAppointmentCheckInRaw(requestParameters, initOverrides) {
    const requestOptions = await this.confirmAppointmentCheckInRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffAppointmentFromJSON(jsonValue));
  }
  /**
   * Receptionist or owner confirms physical patient presence on the appointment\'s clinic-local day. A prior patient arrival request is helpful but not required. Only scheduled clinic appointments can become checked_in. Repeating check-in keeps the first timestamp. The write rechecks staff membership, patient revocation and practitioner assignment. Clients never submit patient identity, workflow status or check-in timestamps. Video admission is separate.
   */
  async confirmAppointmentCheckIn(requestParameters, initOverrides) {
    const response = await this.confirmAppointmentCheckInRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for confirmClinicAppointmentBooking without sending the request
   */
  async confirmClinicAppointmentBookingRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling confirmClinicAppointmentBooking().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling confirmClinicAppointmentBooking().'
      );
    }
    if (requestParameters["bookingConfirmation"] == null) {
      throw new RequiredError(
        "bookingConfirmation",
        'Required parameter "bookingConfirmation" was null or undefined when calling confirmClinicAppointmentBooking().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/{appointmentId}/confirmation`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: BookingConfirmationToJSON(requestParameters["bookingConfirmation"])
    };
  }
  /**
   * Current owner or office assistant (receptionist role) confirms a reservation in advance. No physical arrival or autonomous AI write.
   */
  async confirmClinicAppointmentBookingRaw(requestParameters, initOverrides) {
    const requestOptions = await this.confirmClinicAppointmentBookingRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffAppointmentFromJSON(jsonValue));
  }
  /**
   * Current owner or office assistant (receptionist role) confirms a reservation in advance. No physical arrival or autonomous AI write.
   */
  async confirmClinicAppointmentBooking(requestParameters, initOverrides) {
    const response = await this.confirmClinicAppointmentBookingRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getClinicAppointment without sending the request
   */
  async getClinicAppointmentRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getClinicAppointment().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling getClinicAppointment().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/{appointmentId}`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Reauthorize one private appointment when opening a notification or clinic context. Current owner/reception can read clinic appointments; other current practitioners only their assigned appointments. Patient contacts remain private and deleted patients are excluded. Recheck live membership, identity and assignment before returning the projection. Publication withdrawal/platform pause does not erase existing care access. Owning a notification or supplying its IDs never grants appointment access. Another clinic, offboarding or reassignment returns403/404. No patient data is cached on disk or sent to analytics.
   */
  async getClinicAppointmentRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getClinicAppointmentRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffAppointmentFromJSON(jsonValue));
  }
  /**
   * Reauthorize one private appointment when opening a notification or clinic context. Current owner/reception can read clinic appointments; other current practitioners only their assigned appointments. Patient contacts remain private and deleted patients are excluded. Recheck live membership, identity and assignment before returning the projection. Publication withdrawal/platform pause does not erase existing care access. Owning a notification or supplying its IDs never grants appointment access. Another clinic, offboarding or reassignment returns403/404. No patient data is cached on disk or sent to analytics.
   */
  async getClinicAppointment(requestParameters, initOverrides) {
    const response = await this.getClinicAppointmentRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getClinicAppointments without sending the request
   */
  async getClinicAppointmentsRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getClinicAppointments().'
      );
    }
    if (requestParameters["from"] == null) {
      throw new RequiredError(
        "from",
        'Required parameter "from" was null or undefined when calling getClinicAppointments().'
      );
    }
    if (requestParameters["until"] == null) {
      throw new RequiredError(
        "until",
        'Required parameter "until" was null or undefined when calling getClinicAppointments().'
      );
    }
    const queryParameters = {};
    if (requestParameters["from"] != null) {
      queryParameters["from"] = requestParameters["from"];
    }
    if (requestParameters["until"] != null) {
      queryParameters["until"] = requestParameters["until"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Private clinic schedule: owners and receptionists see the clinic; practitioners see only their own appointments. Patients and outsiders are denied. Patient contact details must never enter public availability or queue projections. Client UTC boundaries represent a selected clinic-local day; the server bounds the interval to seven days.
   */
  async getClinicAppointmentsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getClinicAppointmentsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffAppointmentPageFromJSON(jsonValue));
  }
  /**
   * Private clinic schedule: owners and receptionists see the clinic; practitioners see only their own appointments. Patients and outsiders are denied. Patient contact details must never enter public availability or queue projections. Client UTC boundaries represent a selected clinic-local day; the server bounds the interval to seven days.
   */
  async getClinicAppointments(requestParameters, initOverrides) {
    const response = await this.getClinicAppointmentsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getClinicQueueSettings without sending the request
   */
  async getClinicQueueSettingsRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getClinicQueueSettings().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/queue/settings`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Current clinic staff may view policy. Only owner may change it.
   */
  async getClinicQueueSettingsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getClinicQueueSettingsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ClinicQueueSettingsFromJSON(jsonValue));
  }
  /**
   * Current clinic staff may view policy. Only owner may change it.
   */
  async getClinicQueueSettings(requestParameters, initOverrides) {
    const response = await this.getClinicQueueSettingsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for lookupClinicBookingsByPhone without sending the request
   */
  async lookupClinicBookingsByPhoneRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling lookupClinicBookingsByPhone().'
      );
    }
    if (requestParameters["bookingPhoneLookup"] == null) {
      throw new RequiredError(
        "bookingPhoneLookup",
        'Required parameter "bookingPhoneLookup" was null or undefined when calling lookupClinicBookingsByPhone().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/lookup`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: BookingPhoneLookupToJSON(requestParameters["bookingPhoneLookup"])
    };
  }
  /**
   * Current owner/office assistant only, exact clinic-scoped contact. No cross-clinic or public phone lookup.
   */
  async lookupClinicBookingsByPhoneRaw(requestParameters, initOverrides) {
    const requestOptions = await this.lookupClinicBookingsByPhoneRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ClinicBookingLookupFromJSON(jsonValue));
  }
  /**
   * Current owner/office assistant only, exact clinic-scoped contact. No cross-clinic or public phone lookup.
   */
  async lookupClinicBookingsByPhone(requestParameters, initOverrides) {
    const response = await this.lookupClinicBookingsByPhoneRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for moveClinicQueueNext without sending the request
   */
  async moveClinicQueueNextRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling moveClinicQueueNext().'
      );
    }
    if (requestParameters["clinicQueueMoveNext"] == null) {
      throw new RequiredError(
        "clinicQueueMoveNext",
        'Required parameter "clinicQueueMoveNext" was null or undefined when calling moveClinicQueueNext().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/queue/next`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ClinicQueueMoveNextToJSON(requestParameters["clinicQueueMoveNext"])
    };
  }
  /**
   * Current owner/office assistant chooses a confirmed-present waiting patient under managed policy. Never mark an absent person present or interrupt a consultation.
   */
  async moveClinicQueueNextRaw(requestParameters, initOverrides) {
    const requestOptions = await this.moveClinicQueueNextRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffClinicQueueFromJSON(jsonValue));
  }
  /**
   * Current owner/office assistant chooses a confirmed-present waiting patient under managed policy. Never mark an absent person present or interrupt a consultation.
   */
  async moveClinicQueueNext(requestParameters, initOverrides) {
    const response = await this.moveClinicQueueNextRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for rejectClinicAppointmentBooking without sending the request
   */
  async rejectClinicAppointmentBookingRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling rejectClinicAppointmentBooking().'
      );
    }
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling rejectClinicAppointmentBooking().'
      );
    }
    if (requestParameters["clinicBookingRejection"] == null) {
      throw new RequiredError(
        "clinicBookingRejection",
        'Required parameter "clinicBookingRejection" was null or undefined when calling rejectClinicAppointmentBooking().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/{appointmentId}/rejection`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: ClinicBookingRejectionToJSON(requestParameters["clinicBookingRejection"])
    };
  }
  /**
   * Current owner/office assistant rejects an unarrived booking, releases its slot and retains its record for phone follow-up. No automatic call.
   */
  async rejectClinicAppointmentBookingRaw(requestParameters, initOverrides) {
    const requestOptions = await this.rejectClinicAppointmentBookingRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffAppointmentFromJSON(jsonValue));
  }
  /**
   * Current owner/office assistant rejects an unarrived booking, releases its slot and retains its record for phone follow-up. No automatic call.
   */
  async rejectClinicAppointmentBooking(requestParameters, initOverrides) {
    const response = await this.rejectClinicAppointmentBookingRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for updateClinicQueueSettings without sending the request
   */
  async updateClinicQueueSettingsRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling updateClinicQueueSettings().'
      );
    }
    if (requestParameters["clinicQueueUpdate"] == null) {
      throw new RequiredError(
        "clinicQueueUpdate",
        'Required parameter "clinicQueueUpdate" was null or undefined when calling updateClinicQueueSettings().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/queue/settings`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "PATCH",
      headers: headerParameters,
      query: queryParameters,
      body: ClinicQueueUpdateToJSON(requestParameters["clinicQueueUpdate"])
    };
  }
  /**
   * Owner-only policy update with stale-state protection; no other clinic or in-progress consultation changes.
   */
  async updateClinicQueueSettingsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.updateClinicQueueSettingsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ClinicQueueSettingsFromJSON(jsonValue));
  }
  /**
   * Owner-only policy update with stale-state protection; no other clinic or in-progress consultation changes.
   */
  async updateClinicQueueSettings(requestParameters, initOverrides) {
    const response = await this.updateClinicQueueSettingsRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/ActionResult.ts
function instanceOfActionResult(value) {
  if (!("done" in value) || value["done"] === void 0) return false;
  return true;
}
function ActionResultFromJSON(json) {
  return ActionResultFromJSONTyped(json, false);
}
function ActionResultFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "done": json["done"]
  };
}
function ActionResultToJSON(json) {
  return ActionResultToJSONTyped(json, false);
}
function ActionResultToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "done": value["done"]
  };
}

// clients/typescript/src/models/InvitationAccept.ts
function instanceOfInvitationAccept(value) {
  if (!("token" in value) || value["token"] === void 0) return false;
  return true;
}
function InvitationAcceptFromJSON(json) {
  return InvitationAcceptFromJSONTyped(json, false);
}
function InvitationAcceptFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "token": json["token"]
  };
}
function InvitationAcceptToJSON(json) {
  return InvitationAcceptToJSONTyped(json, false);
}
function InvitationAcceptToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "token": value["token"]
  };
}

// clients/typescript/src/models/InvitationCreate.ts
var InvitationCreateRoleEnum = {
  Practitioner: "practitioner",
  Receptionist: "receptionist"
};
function instanceOfInvitationCreate(value) {
  if (!("email" in value) || value["email"] === void 0) return false;
  if (!("role" in value) || value["role"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function InvitationCreateFromJSON(json) {
  return InvitationCreateFromJSONTyped(json, false);
}
function InvitationCreateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "email": json["email"],
    "role": json["role"],
    "requestId": json["requestId"]
  };
}
function InvitationCreateToJSON(json) {
  return InvitationCreateToJSONTyped(json, false);
}
function InvitationCreateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "email": value["email"],
    "role": value["role"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/StaffInvitation.ts
var StaffInvitationRoleEnum = {
  Practitioner: "practitioner",
  Receptionist: "receptionist"
};
var StaffInvitationStatusEnum = {
  Pending: "pending",
  Accepted: "accepted",
  Revoked: "revoked",
  Expired: "expired"
};
function instanceOfStaffInvitation(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("email" in value) || value["email"] === void 0) return false;
  if (!("role" in value) || value["role"] === void 0) return false;
  if (!("status" in value) || value["status"] === void 0) return false;
  if (!("expiresAt" in value) || value["expiresAt"] === void 0) return false;
  return true;
}
function StaffInvitationFromJSON(json) {
  return StaffInvitationFromJSONTyped(json, false);
}
function StaffInvitationFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "email": json["email"],
    "role": json["role"],
    "status": json["status"],
    "expiresAt": json["expiresAt"]
  };
}
function StaffInvitationToJSON(json) {
  return StaffInvitationToJSONTyped(json, false);
}
function StaffInvitationToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "email": value["email"],
    "role": value["role"],
    "status": value["status"],
    "expiresAt": value["expiresAt"]
  };
}

// clients/typescript/src/models/InvitationCreated.ts
function instanceOfInvitationCreated(value) {
  if (!("invitation" in value) || value["invitation"] === void 0) return false;
  if (!("token" in value) || value["token"] === void 0) return false;
  return true;
}
function InvitationCreatedFromJSON(json) {
  return InvitationCreatedFromJSONTyped(json, false);
}
function InvitationCreatedFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "invitation": StaffInvitationFromJSON(json["invitation"]),
    "token": json["token"]
  };
}
function InvitationCreatedToJSON(json) {
  return InvitationCreatedToJSONTyped(json, false);
}
function InvitationCreatedToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "invitation": StaffInvitationToJSON(value["invitation"]),
    "token": value["token"]
  };
}

// clients/typescript/src/models/InvitationPreview.ts
var InvitationPreviewRoleEnum = {
  Practitioner: "practitioner",
  Receptionist: "receptionist"
};
var InvitationPreviewStatusEnum = {
  Pending: "pending",
  Accepted: "accepted"
};
function instanceOfInvitationPreview(value) {
  if (!("clinicId" in value) || value["clinicId"] === void 0) return false;
  if (!("clinicName" in value) || value["clinicName"] === void 0) return false;
  if (!("role" in value) || value["role"] === void 0) return false;
  if (!("expiresAt" in value) || value["expiresAt"] === void 0) return false;
  if (!("status" in value) || value["status"] === void 0) return false;
  return true;
}
function InvitationPreviewFromJSON(json) {
  return InvitationPreviewFromJSONTyped(json, false);
}
function InvitationPreviewFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicId": json["clinicId"],
    "clinicName": json["clinicName"],
    "role": json["role"],
    "expiresAt": json["expiresAt"],
    "status": json["status"]
  };
}
function InvitationPreviewToJSON(json) {
  return InvitationPreviewToJSONTyped(json, false);
}
function InvitationPreviewToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicId": value["clinicId"],
    "clinicName": value["clinicName"],
    "role": value["role"],
    "expiresAt": value["expiresAt"],
    "status": value["status"]
  };
}

// clients/typescript/src/models/InvitationsPage.ts
function instanceOfInvitationsPage(value) {
  if (!("invitations" in value) || value["invitations"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function InvitationsPageFromJSON(json) {
  return InvitationsPageFromJSONTyped(json, false);
}
function InvitationsPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "invitations": json["invitations"].map(StaffInvitationFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function InvitationsPageToJSON(json) {
  return InvitationsPageToJSONTyped(json, false);
}
function InvitationsPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "invitations": value["invitations"].map(StaffInvitationToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/models/StaffMember.ts
var StaffMemberRoleEnum = {
  Practitioner: "practitioner",
  Dentist: "dentist",
  Receptionist: "receptionist"
};
function instanceOfStaffMember(value) {
  if (!("accountId" in value) || value["accountId"] === void 0) return false;
  if (!("name" in value) || value["name"] === void 0) return false;
  if (!("email" in value) || value["email"] === void 0) return false;
  if (!("role" in value) || value["role"] === void 0) return false;
  if (!("isOwner" in value) || value["isOwner"] === void 0) return false;
  return true;
}
function StaffMemberFromJSON(json) {
  return StaffMemberFromJSONTyped(json, false);
}
function StaffMemberFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "accountId": json["accountId"],
    "name": json["name"],
    "email": json["email"],
    "role": json["role"],
    "isOwner": json["isOwner"]
  };
}
function StaffMemberToJSON(json) {
  return StaffMemberToJSONTyped(json, false);
}
function StaffMemberToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "accountId": value["accountId"],
    "name": value["name"],
    "email": value["email"],
    "role": value["role"],
    "isOwner": value["isOwner"]
  };
}

// clients/typescript/src/models/StaffPage.ts
function instanceOfStaffPage(value) {
  if (!("members" in value) || value["members"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  return true;
}
function StaffPageFromJSON(json) {
  return StaffPageFromJSONTyped(json, false);
}
function StaffPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "members": json["members"].map(StaffMemberFromJSON),
    "nextAfter": json["nextAfter"]
  };
}
function StaffPageToJSON(json) {
  return StaffPageToJSONTyped(json, false);
}
function StaffPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "members": value["members"].map(StaffMemberToJSON),
    "nextAfter": value["nextAfter"]
  };
}

// clients/typescript/src/apis/StaffApi.ts
var StaffApi = class extends BaseAPI {
  /**
   * Creates request options for acceptInvitation without sending the request
   */
  async acceptInvitationRequestOpts(requestParameters) {
    if (requestParameters["invitationAccept"] == null) {
      throw new RequiredError(
        "invitationAccept",
        'Required parameter "invitationAccept" was null or undefined when calling acceptInvitation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/invitations/accept`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: InvitationAcceptToJSON(requestParameters["invitationAccept"])
    };
  }
  /**
   * Accept only as the verified intended email identity. Token goes in the body, never a query string. Replay cannot restore removed membership or another identity.
   */
  async acceptInvitationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.acceptInvitationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ClinicMembershipFromJSON(jsonValue));
  }
  /**
   * Accept only as the verified intended email identity. Token goes in the body, never a query string. Replay cannot restore removed membership or another identity.
   */
  async acceptInvitation(requestParameters, initOverrides) {
    const response = await this.acceptInvitationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for createInvitation without sending the request
   */
  async createInvitationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling createInvitation().'
      );
    }
    if (requestParameters["invitationCreate"] == null) {
      throw new RequiredError(
        "invitationCreate",
        'Required parameter "invitationCreate" was null or undefined when calling createInvitation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/invitations`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: InvitationCreateToJSON(requestParameters["invitationCreate"])
    };
  }
  /**
   * Owner-only email-bound invitation. Returns a private token for explicit sharing; sends no email. Retries reuse requestId. Links expire after 72 hours.
   */
  async createInvitationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.createInvitationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => InvitationCreatedFromJSON(jsonValue));
  }
  /**
   * Owner-only email-bound invitation. Returns a private token for explicit sharing; sends no email. Retries reuse requestId. Links expire after 72 hours.
   */
  async createInvitation(requestParameters, initOverrides) {
    const response = await this.createInvitationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getInvitations without sending the request
   */
  async getInvitationsRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getInvitations().'
      );
    }
    const queryParameters = {};
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/invitations`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   */
  async getInvitationsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getInvitationsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => InvitationsPageFromJSON(jsonValue));
  }
  /**
   */
  async getInvitations(requestParameters, initOverrides) {
    const response = await this.getInvitationsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getStaff without sending the request
   */
  async getStaffRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getStaff().'
      );
    }
    const queryParameters = {};
    if (requestParameters["limit"] != null) {
      queryParameters["limit"] = requestParameters["limit"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/staff`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Owner-only staff listing. Patient memberships are excluded.
   */
  async getStaffRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getStaffRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => StaffPageFromJSON(jsonValue));
  }
  /**
   * Owner-only staff listing. Patient memberships are excluded.
   */
  async getStaff(requestParameters, initOverrides) {
    const response = await this.getStaffRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for previewInvitation without sending the request
   */
  async previewInvitationRequestOpts(requestParameters) {
    if (requestParameters["invitationAccept"] == null) {
      throw new RequiredError(
        "invitationAccept",
        'Required parameter "invitationAccept" was null or undefined when calling previewInvitation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/invitations/preview`;
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: InvitationAcceptToJSON(requestParameters["invitationAccept"])
    };
  }
  /**
   * Verified intended recipient can review the clinic and role before joining. No mutation.
   */
  async previewInvitationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.previewInvitationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => InvitationPreviewFromJSON(jsonValue));
  }
  /**
   * Verified intended recipient can review the clinic and role before joining. No mutation.
   */
  async previewInvitation(requestParameters, initOverrides) {
    const response = await this.previewInvitationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for removeStaff without sending the request
   */
  async removeStaffRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling removeStaff().'
      );
    }
    if (requestParameters["accountId"] == null) {
      throw new RequiredError(
        "accountId",
        'Required parameter "accountId" was null or undefined when calling removeStaff().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/staff/{accountId}`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{accountId}", encodeURIComponent(String(requestParameters["accountId"])));
    return {
      path: urlPath,
      method: "DELETE",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Owner-only removal. Cannot remove an owner. Revokes accepted invitation replay.
   */
  async removeStaffRaw(requestParameters, initOverrides) {
    const requestOptions = await this.removeStaffRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ActionResultFromJSON(jsonValue));
  }
  /**
   * Owner-only removal. Cannot remove an owner. Revokes accepted invitation replay.
   */
  async removeStaff(requestParameters, initOverrides) {
    const response = await this.removeStaffRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for revokeInvitation without sending the request
   */
  async revokeInvitationRequestOpts(requestParameters) {
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling revokeInvitation().'
      );
    }
    if (requestParameters["invitationId"] == null) {
      throw new RequiredError(
        "invitationId",
        'Required parameter "invitationId" was null or undefined when calling revokeInvitation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/invitations/{invitationId}`;
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    urlPath = urlPath.replace("{invitationId}", encodeURIComponent(String(requestParameters["invitationId"])));
    return {
      path: urlPath,
      method: "DELETE",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   */
  async revokeInvitationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.revokeInvitationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => ActionResultFromJSON(jsonValue));
  }
  /**
   */
  async revokeInvitation(requestParameters, initOverrides) {
    const response = await this.revokeInvitationRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/Health.ts
var HealthStatusEnum = {
  Ok: "ok"
};
function instanceOfHealth(value) {
  if (!("status" in value) || value["status"] === void 0) return false;
  if (value["status"] !== "ok") return false;
  if (!("contractVersion" in value) || value["contractVersion"] === void 0) return false;
  return true;
}
function HealthFromJSON(json) {
  return HealthFromJSONTyped(json, false);
}
function HealthFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "status": json["status"],
    "contractVersion": json["contractVersion"]
  };
}
function HealthToJSON(json) {
  return HealthToJSONTyped(json, false);
}
function HealthToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "status": value["status"],
    "contractVersion": value["contractVersion"]
  };
}

// clients/typescript/src/apis/SystemApi.ts
var SystemApi = class extends BaseAPI {
  /**
   * Creates request options for getHealth without sending the request
   */
  async getHealthRequestOpts() {
    const queryParameters = {};
    const headerParameters = {};
    let urlPath = `/health`;
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   */
  async getHealthRaw(initOverrides) {
    const requestOptions = await this.getHealthRequestOpts();
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => HealthFromJSON(jsonValue));
  }
  /**
   */
  async getHealth(initOverrides) {
    const response = await this.getHealthRaw(initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/VideoAdmission.ts
function instanceOfVideoAdmission(value) {
  if (!("confirmAdmission" in value) || value["confirmAdmission"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  if (!("epoch" in value) || value["epoch"] === void 0) return false;
  return true;
}
function VideoAdmissionFromJSON(json) {
  return VideoAdmissionFromJSONTyped(json, false);
}
function VideoAdmissionFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmAdmission": json["confirmAdmission"],
    "requestId": json["requestId"],
    "epoch": json["epoch"]
  };
}
function VideoAdmissionToJSON(json) {
  return VideoAdmissionToJSONTyped(json, false);
}
function VideoAdmissionToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmAdmission": value["confirmAdmission"],
    "requestId": value["requestId"],
    "epoch": value["epoch"]
  };
}

// clients/typescript/src/models/VideoEnd.ts
function instanceOfVideoEnd(value) {
  if (!("confirmEnd" in value) || value["confirmEnd"] === void 0) return false;
  if (!("epoch" in value) || value["epoch"] === void 0) return false;
  return true;
}
function VideoEndFromJSON(json) {
  return VideoEndFromJSONTyped(json, false);
}
function VideoEndFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmEnd": json["confirmEnd"],
    "epoch": json["epoch"]
  };
}
function VideoEndToJSON(json) {
  return VideoEndToJSONTyped(json, false);
}
function VideoEndToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmEnd": value["confirmEnd"],
    "epoch": value["epoch"]
  };
}

// clients/typescript/src/models/VideoRequest.ts
function instanceOfVideoRequest(value) {
  if (!("confirmRequest" in value) || value["confirmRequest"] === void 0) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  return true;
}
function VideoRequestFromJSON(json) {
  return VideoRequestFromJSONTyped(json, false);
}
function VideoRequestFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "confirmRequest": json["confirmRequest"],
    "requestId": json["requestId"]
  };
}
function VideoRequestToJSON(json) {
  return VideoRequestToJSONTyped(json, false);
}
function VideoRequestToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "confirmRequest": value["confirmRequest"],
    "requestId": value["requestId"]
  };
}

// clients/typescript/src/models/VideoIceServer.ts
function instanceOfVideoIceServer(value) {
  if (!("urls" in value) || value["urls"] === void 0) return false;
  if (!("username" in value) || value["username"] === void 0) return false;
  if (!("credential" in value) || value["credential"] === void 0) return false;
  return true;
}
function VideoIceServerFromJSON(json) {
  return VideoIceServerFromJSONTyped(json, false);
}
function VideoIceServerFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "urls": json["urls"],
    "username": json["username"],
    "credential": json["credential"]
  };
}
function VideoIceServerToJSON(json) {
  return VideoIceServerToJSONTyped(json, false);
}
function VideoIceServerToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "urls": value["urls"],
    "username": value["username"],
    "credential": value["credential"]
  };
}

// clients/typescript/src/models/VideoSession.ts
var VideoSessionStateEnum = {
  Waiting: "waiting",
  Admitted: "admitted",
  Ended: "ended",
  Expired: "expired"
};
var VideoSessionParticipantEnum = {
  Patient: "patient",
  Clinician: "clinician"
};
var VideoSessionConnectivityEnum = {
  DirectOnly: "direct_only",
  RelayAvailable: "relay_available"
};
var VideoSessionRefreshAfterSecondsEnum = {
  NUMBER_3: 3
};
function instanceOfVideoSession(value) {
  if (!("sessionId" in value) || value["sessionId"] === void 0) return false;
  if (!("epoch" in value) || value["epoch"] === void 0) return false;
  if (!("state" in value) || value["state"] === void 0) return false;
  if (!("participant" in value) || value["participant"] === void 0) return false;
  if (!("expiresAt" in value) || value["expiresAt"] === void 0) return false;
  if (!("canAdmit" in value) || value["canAdmit"] === void 0) return false;
  if (!("canSignal" in value) || value["canSignal"] === void 0) return false;
  if (!("connectivity" in value) || value["connectivity"] === void 0) return false;
  if (!("iceServers" in value) || value["iceServers"] === void 0) return false;
  if (!("generatedAt" in value) || value["generatedAt"] === void 0) return false;
  if (!("refreshAfterSeconds" in value) || value["refreshAfterSeconds"] === void 0) return false;
  if (value["refreshAfterSeconds"] !== 3) return false;
  return true;
}
function VideoSessionFromJSON(json) {
  return VideoSessionFromJSONTyped(json, false);
}
function VideoSessionFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "sessionId": json["sessionId"],
    "epoch": json["epoch"],
    "state": json["state"],
    "participant": json["participant"],
    "expiresAt": json["expiresAt"],
    "canAdmit": json["canAdmit"],
    "canSignal": json["canSignal"],
    "connectivity": json["connectivity"],
    "iceServers": json["iceServers"].map(VideoIceServerFromJSON),
    "generatedAt": json["generatedAt"],
    "refreshAfterSeconds": json["refreshAfterSeconds"]
  };
}
function VideoSessionToJSON(json) {
  return VideoSessionToJSONTyped(json, false);
}
function VideoSessionToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "sessionId": value["sessionId"],
    "epoch": value["epoch"],
    "state": value["state"],
    "participant": value["participant"],
    "expiresAt": value["expiresAt"],
    "canAdmit": value["canAdmit"],
    "canSignal": value["canSignal"],
    "connectivity": value["connectivity"],
    "iceServers": value["iceServers"].map(VideoIceServerToJSON),
    "generatedAt": value["generatedAt"],
    "refreshAfterSeconds": value["refreshAfterSeconds"]
  };
}

// clients/typescript/src/models/VideoSignalCreate.ts
var VideoSignalCreateKindEnum = {
  Offer: "offer",
  Answer: "answer",
  Ice: "ice"
};
function instanceOfVideoSignalCreate(value) {
  if (!("clientId" in value) || value["clientId"] === void 0) return false;
  if (!("epoch" in value) || value["epoch"] === void 0) return false;
  if (!("kind" in value) || value["kind"] === void 0) return false;
  if (!("payload" in value) || value["payload"] === void 0) return false;
  return true;
}
function VideoSignalCreateFromJSON(json) {
  return VideoSignalCreateFromJSONTyped(json, false);
}
function VideoSignalCreateFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clientId": json["clientId"],
    "epoch": json["epoch"],
    "kind": json["kind"],
    "payload": json["payload"]
  };
}
function VideoSignalCreateToJSON(json) {
  return VideoSignalCreateToJSONTyped(json, false);
}
function VideoSignalCreateToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clientId": value["clientId"],
    "epoch": value["epoch"],
    "kind": value["kind"],
    "payload": value["payload"]
  };
}

// clients/typescript/src/models/VideoSignal.ts
var VideoSignalKindEnum = {
  Offer: "offer",
  Answer: "answer",
  Ice: "ice"
};
function instanceOfVideoSignal(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("clientId" in value) || value["clientId"] === void 0) return false;
  if (!("epoch" in value) || value["epoch"] === void 0) return false;
  if (!("kind" in value) || value["kind"] === void 0) return false;
  if (!("payload" in value) || value["payload"] === void 0) return false;
  return true;
}
function VideoSignalFromJSON(json) {
  return VideoSignalFromJSONTyped(json, false);
}
function VideoSignalFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "clientId": json["clientId"],
    "epoch": json["epoch"],
    "kind": json["kind"],
    "payload": json["payload"]
  };
}
function VideoSignalToJSON(json) {
  return VideoSignalToJSONTyped(json, false);
}
function VideoSignalToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "clientId": value["clientId"],
    "epoch": value["epoch"],
    "kind": value["kind"],
    "payload": value["payload"]
  };
}

// clients/typescript/src/models/VideoSignalPage.ts
function instanceOfVideoSignalPage(value) {
  if (!("signals" in value) || value["signals"] === void 0) return false;
  if (!("nextAfter" in value) || value["nextAfter"] === void 0) return false;
  if (!("generatedAt" in value) || value["generatedAt"] === void 0) return false;
  return true;
}
function VideoSignalPageFromJSON(json) {
  return VideoSignalPageFromJSONTyped(json, false);
}
function VideoSignalPageFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "signals": json["signals"].map(VideoSignalFromJSON),
    "nextAfter": json["nextAfter"],
    "generatedAt": json["generatedAt"]
  };
}
function VideoSignalPageToJSON(json) {
  return VideoSignalPageToJSONTyped(json, false);
}
function VideoSignalPageToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "signals": value["signals"].map(VideoSignalToJSON),
    "nextAfter": value["nextAfter"],
    "generatedAt": value["generatedAt"]
  };
}

// clients/typescript/src/models/VideoSignalReceipt.ts
function instanceOfVideoSignalReceipt(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("clientId" in value) || value["clientId"] === void 0) return false;
  if (!("epoch" in value) || value["epoch"] === void 0) return false;
  return true;
}
function VideoSignalReceiptFromJSON(json) {
  return VideoSignalReceiptFromJSONTyped(json, false);
}
function VideoSignalReceiptFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "clientId": json["clientId"],
    "epoch": json["epoch"]
  };
}
function VideoSignalReceiptToJSON(json) {
  return VideoSignalReceiptToJSONTyped(json, false);
}
function VideoSignalReceiptToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "clientId": value["clientId"],
    "epoch": value["epoch"]
  };
}

// clients/typescript/src/apis/VideoApi.ts
var VideoApi = class extends BaseAPI {
  /**
   * Creates request options for admitVideoConsultation without sending the request
   */
  async admitVideoConsultationRequestOpts(requestParameters) {
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling admitVideoConsultation().'
      );
    }
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling admitVideoConsultation().'
      );
    }
    if (requestParameters["videoAdmission"] == null) {
      throw new RequiredError(
        "videoAdmission",
        'Required parameter "videoAdmission" was null or undefined when calling admitVideoConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/{appointmentId}/video/admit`;
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: VideoAdmissionToJSON(requestParameters["videoAdmission"])
    };
  }
  /**
   * Assigned active clinician deliberately admits a waiting patient. Admission rotates the signaling epoch and enforces one active consultation across clinics.
   */
  async admitVideoConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.admitVideoConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => VideoSessionFromJSON(jsonValue));
  }
  /**
   * Assigned active clinician deliberately admits a waiting patient. Admission rotates the signaling epoch and enforces one active consultation across clinics.
   */
  async admitVideoConsultation(requestParameters, initOverrides) {
    const response = await this.admitVideoConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for endVideoConsultation without sending the request
   */
  async endVideoConsultationRequestOpts(requestParameters) {
    if (requestParameters["sessionId"] == null) {
      throw new RequiredError(
        "sessionId",
        'Required parameter "sessionId" was null or undefined when calling endVideoConsultation().'
      );
    }
    if (requestParameters["videoEnd"] == null) {
      throw new RequiredError(
        "videoEnd",
        'Required parameter "videoEnd" was null or undefined when calling endVideoConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/video/{sessionId}/end`;
    urlPath = urlPath.replace("{sessionId}", encodeURIComponent(String(requestParameters["sessionId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: VideoEndToJSON(requestParameters["videoEnd"])
    };
  }
  /**
   * Either current participant may end or withdraw the matching epoch. Remove ephemeral signaling and require clients to stop media tracks.
   */
  async endVideoConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.endVideoConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => VideoSessionFromJSON(jsonValue));
  }
  /**
   * Either current participant may end or withdraw the matching epoch. Remove ephemeral signaling and require clients to stop media tracks.
   */
  async endVideoConsultation(requestParameters, initOverrides) {
    const response = await this.endVideoConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getClinicVideoConsultation without sending the request
   */
  async getClinicVideoConsultationRequestOpts(requestParameters) {
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling getClinicVideoConsultation().'
      );
    }
    if (requestParameters["clinicId"] == null) {
      throw new RequiredError(
        "clinicId",
        'Required parameter "clinicId" was null or undefined when calling getClinicVideoConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/clinics/{clinicId}/appointments/{appointmentId}/video`;
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    urlPath = urlPath.replace("{clinicId}", encodeURIComponent(String(requestParameters["clinicId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Assigned active clinician only. Owners and receptionists gain no video access from administrative permissions.
   */
  async getClinicVideoConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getClinicVideoConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => VideoSessionFromJSON(jsonValue));
  }
  /**
   * Assigned active clinician only. Owners and receptionists gain no video access from administrative permissions.
   */
  async getClinicVideoConsultation(requestParameters, initOverrides) {
    const response = await this.getClinicVideoConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getMyVideoConsultation without sending the request
   */
  async getMyVideoConsultationRequestOpts(requestParameters) {
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling getMyVideoConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/appointments/{appointmentId}/video`;
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Only the current patient may inspect their scheduled video appointment request.
   */
  async getMyVideoConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getMyVideoConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => VideoSessionFromJSON(jsonValue));
  }
  /**
   * Only the current patient may inspect their scheduled video appointment request.
   */
  async getMyVideoConsultation(requestParameters, initOverrides) {
    const response = await this.getMyVideoConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getVideoSession without sending the request
   */
  async getVideoSessionRequestOpts(requestParameters) {
    if (requestParameters["sessionId"] == null) {
      throw new RequiredError(
        "sessionId",
        'Required parameter "sessionId" was null or undefined when calling getVideoSession().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/video/{sessionId}`;
    urlPath = urlPath.replace("{sessionId}", encodeURIComponent(String(requestParameters["sessionId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Current patient or assigned active clinician only; reauthorize every request and clear expired signaling.
   */
  async getVideoSessionRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getVideoSessionRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => VideoSessionFromJSON(jsonValue));
  }
  /**
   * Current patient or assigned active clinician only; reauthorize every request and clear expired signaling.
   */
  async getVideoSession(requestParameters, initOverrides) {
    const response = await this.getVideoSessionRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for getVideoSignals without sending the request
   */
  async getVideoSignalsRequestOpts(requestParameters) {
    if (requestParameters["sessionId"] == null) {
      throw new RequiredError(
        "sessionId",
        'Required parameter "sessionId" was null or undefined when calling getVideoSignals().'
      );
    }
    if (requestParameters["epoch"] == null) {
      throw new RequiredError(
        "epoch",
        'Required parameter "epoch" was null or undefined when calling getVideoSignals().'
      );
    }
    const queryParameters = {};
    if (requestParameters["epoch"] != null) {
      queryParameters["epoch"] = requestParameters["epoch"];
    }
    if (requestParameters["after"] != null) {
      queryParameters["after"] = requestParameters["after"];
    }
    const headerParameters = {};
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/video/{sessionId}/signals`;
    urlPath = urlPath.replace("{sessionId}", encodeURIComponent(String(requestParameters["sessionId"])));
    return {
      path: urlPath,
      method: "GET",
      headers: headerParameters,
      query: queryParameters
    };
  }
  /**
   * Admitted current participants only. Return only the other participant signals for this epoch; no media is recorded.
   */
  async getVideoSignalsRaw(requestParameters, initOverrides) {
    const requestOptions = await this.getVideoSignalsRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => VideoSignalPageFromJSON(jsonValue));
  }
  /**
   * Admitted current participants only. Return only the other participant signals for this epoch; no media is recorded.
   */
  async getVideoSignals(requestParameters, initOverrides) {
    const response = await this.getVideoSignalsRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for requestVideoConsultation without sending the request
   */
  async requestVideoConsultationRequestOpts(requestParameters) {
    if (requestParameters["appointmentId"] == null) {
      throw new RequiredError(
        "appointmentId",
        'Required parameter "appointmentId" was null or undefined when calling requestVideoConsultation().'
      );
    }
    if (requestParameters["videoRequest"] == null) {
      throw new RequiredError(
        "videoRequest",
        'Required parameter "videoRequest" was null or undefined when calling requestVideoConsultation().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/me/appointments/{appointmentId}/video`;
    urlPath = urlPath.replace("{appointmentId}", encodeURIComponent(String(requestParameters["appointmentId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: VideoRequestToJSON(requestParameters["videoRequest"])
    };
  }
  /**
   * Explicitly request the assigned clinician for a scheduled video appointment. The server enforces ownership and time eligibility; replaying a request never starts media.
   */
  async requestVideoConsultationRaw(requestParameters, initOverrides) {
    const requestOptions = await this.requestVideoConsultationRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => VideoSessionFromJSON(jsonValue));
  }
  /**
   * Explicitly request the assigned clinician for a scheduled video appointment. The server enforces ownership and time eligibility; replaying a request never starts media.
   */
  async requestVideoConsultation(requestParameters, initOverrides) {
    const response = await this.requestVideoConsultationRaw(requestParameters, initOverrides);
    return await response.value();
  }
  /**
   * Creates request options for sendVideoSignal without sending the request
   */
  async sendVideoSignalRequestOpts(requestParameters) {
    if (requestParameters["sessionId"] == null) {
      throw new RequiredError(
        "sessionId",
        'Required parameter "sessionId" was null or undefined when calling sendVideoSignal().'
      );
    }
    if (requestParameters["videoSignalCreate"] == null) {
      throw new RequiredError(
        "videoSignalCreate",
        'Required parameter "videoSignalCreate" was null or undefined when calling sendVideoSignal().'
      );
    }
    const queryParameters = {};
    const headerParameters = {};
    headerParameters["Content-Type"] = "application/json";
    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("FirebaseBearer", []);
      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    let urlPath = `/video/{sessionId}/signals`;
    urlPath = urlPath.replace("{sessionId}", encodeURIComponent(String(requestParameters["sessionId"])));
    return {
      path: urlPath,
      method: "POST",
      headers: headerParameters,
      query: queryParameters,
      body: VideoSignalCreateToJSON(requestParameters["videoSignalCreate"])
    };
  }
  /**
   * Admitted current participants only. Validate signaling type and payload server-side, deduplicate clientId, bound session traffic and reject stale epochs. Never log SDP or ICE.
   */
  async sendVideoSignalRaw(requestParameters, initOverrides) {
    const requestOptions = await this.sendVideoSignalRequestOpts(requestParameters);
    const response = await this.request(requestOptions, initOverrides);
    return new JSONApiResponse(response, (jsonValue) => VideoSignalReceiptFromJSON(jsonValue));
  }
  /**
   * Admitted current participants only. Validate signaling type and payload server-side, deduplicate clientId, bound session traffic and reject stale epochs. Never log SDP or ICE.
   */
  async sendVideoSignal(requestParameters, initOverrides) {
    const response = await this.sendVideoSignalRaw(requestParameters, initOverrides);
    return await response.value();
  }
};

// clients/typescript/src/models/AiAnswerProductArguments.ts
function instanceOfAiAnswerProductArguments(value) {
  if (!("sourceRef" in value) || value["sourceRef"] === void 0) return false;
  return true;
}
function AiAnswerProductArgumentsFromJSON(json) {
  return AiAnswerProductArgumentsFromJSONTyped(json, false);
}
function AiAnswerProductArgumentsFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "sourceRef": json["sourceRef"]
  };
}
function AiAnswerProductArgumentsToJSON(json) {
  return AiAnswerProductArgumentsToJSONTyped(json, false);
}
function AiAnswerProductArgumentsToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "sourceRef": value["sourceRef"]
  };
}

// clients/typescript/src/models/AiBridgeRequestChoicesInner.ts
var AiBridgeRequestChoicesInnerKindEnum = {
  Clinic: "clinic",
  Slot: "slot",
  Source: "source"
};
function instanceOfAiBridgeRequestChoicesInner(value) {
  if (!("ref" in value) || value["ref"] === void 0) return false;
  if (!("kind" in value) || value["kind"] === void 0) return false;
  return true;
}
function AiBridgeRequestChoicesInnerFromJSON(json) {
  return AiBridgeRequestChoicesInnerFromJSONTyped(json, false);
}
function AiBridgeRequestChoicesInnerFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "ref": json["ref"],
    "kind": json["kind"]
  };
}
function AiBridgeRequestChoicesInnerToJSON(json) {
  return AiBridgeRequestChoicesInnerToJSONTyped(json, false);
}
function AiBridgeRequestChoicesInnerToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "ref": value["ref"],
    "kind": value["kind"]
  };
}

// clients/typescript/src/models/AiBridgeRequest.ts
var AiBridgeRequestVersionEnum = {
  NUMBER_1: 1
};
var AiBridgeRequestLanguageEnum = {
  En: "en",
  Ar: "ar"
};
var AiBridgeRequestAllowedToolsEnum = {
  Clarify: "clarify",
  FindClinics: "find_clinics",
  FindSlots: "find_slots",
  PrepareBooking: "prepare_booking",
  ReadSchedule: "read_schedule",
  AnswerProductQuestion: "answer_product_question"
};
function instanceOfAiBridgeRequest(value) {
  if (!("version" in value) || value["version"] === void 0) return false;
  if (value["version"] !== 1) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  if (!("contextDigest" in value) || value["contextDigest"] === void 0) return false;
  if (!("disclosureId" in value) || value["disclosureId"] === void 0) return false;
  if (!("language" in value) || value["language"] === void 0) return false;
  if (!("message" in value) || value["message"] === void 0) return false;
  if (!("allowedTools" in value) || value["allowedTools"] === void 0) return false;
  if (!("choices" in value) || value["choices"] === void 0) return false;
  if (!("disclosureDigest" in value) || value["disclosureDigest"] === void 0) return false;
  return true;
}
function AiBridgeRequestFromJSON(json) {
  return AiBridgeRequestFromJSONTyped(json, false);
}
function AiBridgeRequestFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "version": json["version"],
    "requestId": json["requestId"],
    "contextDigest": json["contextDigest"],
    "disclosureId": json["disclosureId"],
    "language": json["language"],
    "message": json["message"],
    "allowedTools": new Set(json["allowedTools"]),
    "choices": json["choices"].map(AiBridgeRequestChoicesInnerFromJSON),
    "disclosureDigest": json["disclosureDigest"]
  };
}
function AiBridgeRequestToJSON(json) {
  return AiBridgeRequestToJSONTyped(json, false);
}
function AiBridgeRequestToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "version": value["version"],
    "requestId": value["requestId"],
    "contextDigest": value["contextDigest"],
    "disclosureId": value["disclosureId"],
    "language": value["language"],
    "message": value["message"],
    "allowedTools": Array.from(value["allowedTools"]),
    "choices": value["choices"].map(AiBridgeRequestChoicesInnerToJSON),
    "disclosureDigest": value["disclosureDigest"]
  };
}

// clients/typescript/src/models/AiClarifyArguments.ts
var AiClarifyArgumentsFieldEnum = {
  Clinic: "clinic",
  Service: "service",
  Time: "time"
};
function instanceOfAiClarifyArguments(value) {
  if (!("field" in value) || value["field"] === void 0) return false;
  return true;
}
function AiClarifyArgumentsFromJSON(json) {
  return AiClarifyArgumentsFromJSONTyped(json, false);
}
function AiClarifyArgumentsFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "field": json["field"]
  };
}
function AiClarifyArgumentsToJSON(json) {
  return AiClarifyArgumentsToJSONTyped(json, false);
}
function AiClarifyArgumentsToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "field": value["field"]
  };
}

// clients/typescript/src/models/AiFindSlotsArguments.ts
function instanceOfAiFindSlotsArguments(value) {
  if (!("clinicRef" in value) || value["clinicRef"] === void 0) return false;
  return true;
}
function AiFindSlotsArgumentsFromJSON(json) {
  return AiFindSlotsArgumentsFromJSONTyped(json, false);
}
function AiFindSlotsArgumentsFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicRef": json["clinicRef"]
  };
}
function AiFindSlotsArgumentsToJSON(json) {
  return AiFindSlotsArgumentsToJSONTyped(json, false);
}
function AiFindSlotsArgumentsToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicRef": value["clinicRef"]
  };
}

// clients/typescript/src/models/AiToolArguments.ts
var AiToolArgumentsFieldEnum = {
  Clinic: "clinic",
  Service: "service",
  Time: "time"
};
function instanceOfAiToolArguments(value) {
  return true;
}
function AiToolArgumentsFromJSON(json) {
  return AiToolArgumentsFromJSONTyped(json, false);
}
function AiToolArgumentsFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "field": json["field"] == null ? void 0 : json["field"],
    "clinicRef": json["clinicRef"] == null ? void 0 : json["clinicRef"],
    "slotRef": json["slotRef"] == null ? void 0 : json["slotRef"],
    "day": json["day"] == null ? void 0 : json["day"],
    "sourceRef": json["sourceRef"] == null ? void 0 : json["sourceRef"]
  };
}
function AiToolArgumentsToJSON(json) {
  return AiToolArgumentsToJSONTyped(json, false);
}
function AiToolArgumentsToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "field": value["field"],
    "clinicRef": value["clinicRef"],
    "slotRef": value["slotRef"],
    "day": value["day"],
    "sourceRef": value["sourceRef"]
  };
}

// clients/typescript/src/models/AiPlan.ts
var AiPlanVersionEnum = {
  NUMBER_1: 1
};
var AiPlanToolEnum = {
  Clarify: "clarify",
  FindClinics: "find_clinics",
  FindSlots: "find_slots",
  PrepareBooking: "prepare_booking",
  ReadSchedule: "read_schedule",
  AnswerProductQuestion: "answer_product_question"
};
function instanceOfAiPlan(value) {
  if (!("version" in value) || value["version"] === void 0) return false;
  if (value["version"] !== 1) return false;
  if (!("requestId" in value) || value["requestId"] === void 0) return false;
  if (!("contextDigest" in value) || value["contextDigest"] === void 0) return false;
  if (!("tool" in value) || value["tool"] === void 0) return false;
  if (!("arguments" in value) || value["arguments"] === void 0) return false;
  return true;
}
function AiPlanFromJSON(json) {
  return AiPlanFromJSONTyped(json, false);
}
function AiPlanFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "version": json["version"],
    "requestId": json["requestId"],
    "contextDigest": json["contextDigest"],
    "tool": json["tool"],
    "arguments": AiToolArgumentsFromJSON(json["arguments"])
  };
}
function AiPlanToJSON(json) {
  return AiPlanToJSONTyped(json, false);
}
function AiPlanToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "version": value["version"],
    "requestId": value["requestId"],
    "contextDigest": value["contextDigest"],
    "tool": value["tool"],
    "arguments": AiToolArgumentsToJSON(value["arguments"])
  };
}

// clients/typescript/src/models/AiPrepareBookingArguments.ts
function instanceOfAiPrepareBookingArguments(value) {
  if (!("slotRef" in value) || value["slotRef"] === void 0) return false;
  return true;
}
function AiPrepareBookingArgumentsFromJSON(json) {
  return AiPrepareBookingArgumentsFromJSONTyped(json, false);
}
function AiPrepareBookingArgumentsFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "slotRef": json["slotRef"]
  };
}
function AiPrepareBookingArgumentsToJSON(json) {
  return AiPrepareBookingArgumentsToJSONTyped(json, false);
}
function AiPrepareBookingArgumentsToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "slotRef": value["slotRef"]
  };
}

// clients/typescript/src/models/AiProviderDisclosure.ts
var AiProviderDisclosureModeEnum = {
  SessionBridge: "session_bridge",
  HostedApi: "hosted_api",
  SelfHosted: "self_hosted"
};
function instanceOfAiProviderDisclosure(value) {
  if (!("id" in value) || value["id"] === void 0) return false;
  if (!("providerName" in value) || value["providerName"] === void 0) return false;
  if (!("modelName" in value) || value["modelName"] === void 0) return false;
  if (!("mode" in value) || value["mode"] === void 0) return false;
  if (!("dataSummary" in value) || value["dataSummary"] === void 0) return false;
  if (!("retentionSummary" in value) || value["retentionSummary"] === void 0) return false;
  if (!("trainingSummary" in value) || value["trainingSummary"] === void 0) return false;
  if (!("processingSummary" in value) || value["processingSummary"] === void 0) return false;
  if (!("policyUrls" in value) || value["policyUrls"] === void 0) return false;
  if (!("checkedAt" in value) || value["checkedAt"] === void 0) return false;
  return true;
}
function AiProviderDisclosureFromJSON(json) {
  return AiProviderDisclosureFromJSONTyped(json, false);
}
function AiProviderDisclosureFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "id": json["id"],
    "providerName": json["providerName"],
    "modelName": json["modelName"],
    "mode": json["mode"],
    "dataSummary": json["dataSummary"],
    "retentionSummary": json["retentionSummary"],
    "trainingSummary": json["trainingSummary"],
    "processingSummary": json["processingSummary"],
    "policyUrls": new Set(json["policyUrls"]),
    "checkedAt": json["checkedAt"]
  };
}
function AiProviderDisclosureToJSON(json) {
  return AiProviderDisclosureToJSONTyped(json, false);
}
function AiProviderDisclosureToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "id": value["id"],
    "providerName": value["providerName"],
    "modelName": value["modelName"],
    "mode": value["mode"],
    "dataSummary": value["dataSummary"],
    "retentionSummary": value["retentionSummary"],
    "trainingSummary": value["trainingSummary"],
    "processingSummary": value["processingSummary"],
    "policyUrls": Array.from(value["policyUrls"]),
    "checkedAt": value["checkedAt"]
  };
}

// clients/typescript/src/models/AiReadScheduleArguments.ts
function instanceOfAiReadScheduleArguments(value) {
  if (!("clinicRef" in value) || value["clinicRef"] === void 0) return false;
  if (!("day" in value) || value["day"] === void 0) return false;
  return true;
}
function AiReadScheduleArgumentsFromJSON(json) {
  return AiReadScheduleArgumentsFromJSONTyped(json, false);
}
function AiReadScheduleArgumentsFromJSONTyped(json, ignoreDiscriminator) {
  if (json == null) {
    return json;
  }
  return {
    "clinicRef": json["clinicRef"],
    "day": json["day"]
  };
}
function AiReadScheduleArgumentsToJSON(json) {
  return AiReadScheduleArgumentsToJSONTyped(json, false);
}
function AiReadScheduleArgumentsToJSONTyped(value, ignoreDiscriminator = false) {
  if (value == null) {
    return value;
  }
  return {
    "clinicRef": value["clinicRef"],
    "day": value["day"]
  };
}
export {
  AccountApi,
  AccountFromJSON,
  AccountFromJSONTyped,
  AccountToJSON,
  AccountToJSONTyped,
  ActionResultFromJSON,
  ActionResultFromJSONTyped,
  ActionResultToJSON,
  ActionResultToJSONTyped,
  AiAnswerProductArgumentsFromJSON,
  AiAnswerProductArgumentsFromJSONTyped,
  AiAnswerProductArgumentsToJSON,
  AiAnswerProductArgumentsToJSONTyped,
  AiBridgeRequestAllowedToolsEnum,
  AiBridgeRequestChoicesInnerFromJSON,
  AiBridgeRequestChoicesInnerFromJSONTyped,
  AiBridgeRequestChoicesInnerKindEnum,
  AiBridgeRequestChoicesInnerToJSON,
  AiBridgeRequestChoicesInnerToJSONTyped,
  AiBridgeRequestFromJSON,
  AiBridgeRequestFromJSONTyped,
  AiBridgeRequestLanguageEnum,
  AiBridgeRequestToJSON,
  AiBridgeRequestToJSONTyped,
  AiBridgeRequestVersionEnum,
  AiClarifyArgumentsFieldEnum,
  AiClarifyArgumentsFromJSON,
  AiClarifyArgumentsFromJSONTyped,
  AiClarifyArgumentsToJSON,
  AiClarifyArgumentsToJSONTyped,
  AiFindSlotsArgumentsFromJSON,
  AiFindSlotsArgumentsFromJSONTyped,
  AiFindSlotsArgumentsToJSON,
  AiFindSlotsArgumentsToJSONTyped,
  AiPlanFromJSON,
  AiPlanFromJSONTyped,
  AiPlanToJSON,
  AiPlanToJSONTyped,
  AiPlanToolEnum,
  AiPlanVersionEnum,
  AiPrepareBookingArgumentsFromJSON,
  AiPrepareBookingArgumentsFromJSONTyped,
  AiPrepareBookingArgumentsToJSON,
  AiPrepareBookingArgumentsToJSONTyped,
  AiProviderDisclosureFromJSON,
  AiProviderDisclosureFromJSONTyped,
  AiProviderDisclosureModeEnum,
  AiProviderDisclosureToJSON,
  AiProviderDisclosureToJSONTyped,
  AiReadScheduleArgumentsFromJSON,
  AiReadScheduleArgumentsFromJSONTyped,
  AiReadScheduleArgumentsToJSON,
  AiReadScheduleArgumentsToJSONTyped,
  AiToolArgumentsFieldEnum,
  AiToolArgumentsFromJSON,
  AiToolArgumentsFromJSONTyped,
  AiToolArgumentsToJSON,
  AiToolArgumentsToJSONTyped,
  AnalyticsApi,
  AndroidPushRegistrationFromJSON,
  AndroidPushRegistrationFromJSONTyped,
  AndroidPushRegistrationLanguageEnum,
  AndroidPushRegistrationToJSON,
  AndroidPushRegistrationToJSONTyped,
  ApiErrorFromJSON,
  ApiErrorFromJSONTyped,
  ApiErrorToJSON,
  ApiErrorToJSONTyped,
  AppointmentClinicFromJSON,
  AppointmentClinicFromJSONTyped,
  AppointmentClinicToJSON,
  AppointmentClinicToJSONTyped,
  AppointmentCreateFromJSON,
  AppointmentCreateFromJSONTyped,
  AppointmentCreateToJSON,
  AppointmentCreateToJSONTyped,
  AppointmentPatientContactFromJSON,
  AppointmentPatientContactFromJSONTyped,
  AppointmentPatientContactToJSON,
  AppointmentPatientContactToJSONTyped,
  AppointmentPractitionerFromJSON,
  AppointmentPractitionerFromJSONTyped,
  AppointmentPractitionerToJSON,
  AppointmentPractitionerToJSONTyped,
  AppointmentsApi,
  ArrivalRequestFromJSON,
  ArrivalRequestFromJSONTyped,
  ArrivalRequestToJSON,
  ArrivalRequestToJSONTyped,
  AvailabilityApi,
  BASE_PATH,
  BaseAPI,
  BlobApiResponse,
  BookingConfirmationFromJSON,
  BookingConfirmationFromJSONTyped,
  BookingConfirmationToJSON,
  BookingConfirmationToJSONTyped,
  BookingPhoneLookupFromJSON,
  BookingPhoneLookupFromJSONTyped,
  BookingPhoneLookupToJSON,
  BookingPhoneLookupToJSONTyped,
  COLLECTION_FORMATS,
  CalendlyApi,
  CalendlyAuthorizationFromJSON,
  CalendlyAuthorizationFromJSONTyped,
  CalendlyAuthorizationToJSON,
  CalendlyAuthorizationToJSONTyped,
  CalendlyConnectCompleteFromJSON,
  CalendlyConnectCompleteFromJSONTyped,
  CalendlyConnectCompleteToJSON,
  CalendlyConnectCompleteToJSONTyped,
  CalendlyConnectStartFromJSON,
  CalendlyConnectStartFromJSONTyped,
  CalendlyConnectStartToJSON,
  CalendlyConnectStartToJSONTyped,
  CalendlyConnectionFromJSON,
  CalendlyConnectionFromJSONTyped,
  CalendlyConnectionStatusEnum,
  CalendlyConnectionToJSON,
  CalendlyConnectionToJSONTyped,
  CalendlyDisconnectFromJSON,
  CalendlyDisconnectFromJSONTyped,
  CalendlyDisconnectToJSON,
  CalendlyDisconnectToJSONTyped,
  CheckInConfirmationFromJSON,
  CheckInConfirmationFromJSONTyped,
  CheckInConfirmationToJSON,
  CheckInConfirmationToJSONTyped,
  ClinicBookingLookupFromJSON,
  ClinicBookingLookupFromJSONTyped,
  ClinicBookingLookupToJSON,
  ClinicBookingLookupToJSONTyped,
  ClinicBookingRejectionFromJSON,
  ClinicBookingRejectionFromJSONTyped,
  ClinicBookingRejectionToJSON,
  ClinicBookingRejectionToJSONTyped,
  ClinicCancellationFromJSON,
  ClinicCancellationFromJSONTyped,
  ClinicCancellationReasonEnum,
  ClinicCancellationToJSON,
  ClinicCancellationToJSONTyped,
  ClinicCreateFromJSON,
  ClinicCreateFromJSONTyped,
  ClinicCreateToJSON,
  ClinicCreateToJSONTyped,
  ClinicMembershipFromJSON,
  ClinicMembershipFromJSONTyped,
  ClinicMembershipRoleEnum,
  ClinicMembershipToJSON,
  ClinicMembershipToJSONTyped,
  ClinicPatientContactFromJSON,
  ClinicPatientContactFromJSONTyped,
  ClinicPatientContactToJSON,
  ClinicPatientContactToJSONTyped,
  ClinicQueueFromJSON,
  ClinicQueueFromJSONTyped,
  ClinicQueueMoveNextFromJSON,
  ClinicQueueMoveNextFromJSONTyped,
  ClinicQueueMoveNextSourceEnum,
  ClinicQueueMoveNextToJSON,
  ClinicQueueMoveNextToJSONTyped,
  ClinicQueuePolicyEnum,
  ClinicQueueRefreshAfterSecondsEnum,
  ClinicQueueSettingsFromJSON,
  ClinicQueueSettingsFromJSONTyped,
  ClinicQueueSettingsPolicyEnum,
  ClinicQueueSettingsToJSON,
  ClinicQueueSettingsToJSONTyped,
  ClinicQueueToJSON,
  ClinicQueueToJSONTyped,
  ClinicQueueUpdateFromJSON,
  ClinicQueueUpdateFromJSONTyped,
  ClinicQueueUpdatePolicyEnum,
  ClinicQueueUpdateToJSON,
  ClinicQueueUpdateToJSONTyped,
  ClinicSlotReplacementFromJSON,
  ClinicSlotReplacementFromJSONTyped,
  ClinicSlotReplacementSourceEnum,
  ClinicSlotReplacementToJSON,
  ClinicSlotReplacementToJSONTyped,
  ClinicsApi,
  Configuration,
  ConsultationCompleteFromJSON,
  ConsultationCompleteFromJSONTyped,
  ConsultationCompleteToJSON,
  ConsultationCompleteToJSONTyped,
  ConsultationStartFromJSON,
  ConsultationStartFromJSONTyped,
  ConsultationStartToJSON,
  ConsultationStartToJSONTyped,
  ConsultationsApi,
  DefaultConfig,
  DirectoryApi,
  DirectoryPageFromJSON,
  DirectoryPageFromJSONTyped,
  DirectoryPageToJSON,
  DirectoryPageToJSONTyped,
  DirectoryProfileFromJSON,
  DirectoryProfileFromJSONTyped,
  DirectoryProfileToJSON,
  DirectoryProfileToJSONTyped,
  DirectorySettingsFromJSON,
  DirectorySettingsFromJSONTyped,
  DirectorySettingsToJSON,
  DirectorySettingsToJSONTyped,
  DirectoryUpdateFromJSON,
  DirectoryUpdateFromJSONTyped,
  DirectoryUpdateToJSON,
  DirectoryUpdateToJSONTyped,
  EventsAcceptedFromJSON,
  EventsAcceptedFromJSONTyped,
  EventsAcceptedToJSON,
  EventsAcceptedToJSONTyped,
  FetchError,
  HealthFromJSON,
  HealthFromJSONTyped,
  HealthStatusEnum,
  HealthToJSON,
  HealthToJSONTyped,
  InboxNotificationFromJSON,
  InboxNotificationFromJSONTyped,
  InboxNotificationKindEnum,
  InboxNotificationToJSON,
  InboxNotificationToJSONTyped,
  InvitationAcceptFromJSON,
  InvitationAcceptFromJSONTyped,
  InvitationAcceptToJSON,
  InvitationAcceptToJSONTyped,
  InvitationCreateFromJSON,
  InvitationCreateFromJSONTyped,
  InvitationCreateRoleEnum,
  InvitationCreateToJSON,
  InvitationCreateToJSONTyped,
  InvitationCreatedFromJSON,
  InvitationCreatedFromJSONTyped,
  InvitationCreatedToJSON,
  InvitationCreatedToJSONTyped,
  InvitationPreviewFromJSON,
  InvitationPreviewFromJSONTyped,
  InvitationPreviewRoleEnum,
  InvitationPreviewStatusEnum,
  InvitationPreviewToJSON,
  InvitationPreviewToJSONTyped,
  InvitationsPageFromJSON,
  InvitationsPageFromJSONTyped,
  InvitationsPageToJSON,
  InvitationsPageToJSONTyped,
  JSONApiResponse,
  ManagedSlotFromJSON,
  ManagedSlotFromJSONTyped,
  ManagedSlotKindEnum,
  ManagedSlotPageFromJSON,
  ManagedSlotPageFromJSONTyped,
  ManagedSlotPageToJSON,
  ManagedSlotPageToJSONTyped,
  ManagedSlotStatusEnum,
  ManagedSlotToJSON,
  ManagedSlotToJSONTyped,
  MyAppointmentQueueFromJSON,
  MyAppointmentQueueFromJSONTyped,
  MyAppointmentQueueStatusEnum,
  MyAppointmentQueueToJSON,
  MyAppointmentQueueToJSONTyped,
  NotificationClinicFromJSON,
  NotificationClinicFromJSONTyped,
  NotificationClinicToJSON,
  NotificationClinicToJSONTyped,
  NotificationPageFromJSON,
  NotificationPageFromJSONTyped,
  NotificationPageRefreshAfterSecondsEnum,
  NotificationPageToJSON,
  NotificationPageToJSONTyped,
  NotificationReadFromJSON,
  NotificationReadFromJSONTyped,
  NotificationReadToJSON,
  NotificationReadToJSONTyped,
  NotificationsApi,
  OfficeAppointmentCreateFromJSON,
  OfficeAppointmentCreateFromJSONTyped,
  OfficeAppointmentCreateToJSON,
  OfficeAppointmentCreateToJSONTyped,
  OfficeAppointmentFromJSON,
  OfficeAppointmentFromJSONTyped,
  OfficeAppointmentPageFromJSON,
  OfficeAppointmentPageFromJSONTyped,
  OfficeAppointmentPageToJSON,
  OfficeAppointmentPageToJSONTyped,
  OfficeAppointmentSourceEnum,
  OfficeAppointmentStatusEnum,
  OfficeAppointmentToJSON,
  OfficeAppointmentToJSONTyped,
  OfficeAppointmentsApi,
  PatientAppointmentFromJSON,
  PatientAppointmentFromJSONTyped,
  PatientAppointmentKindEnum,
  PatientAppointmentPageFromJSON,
  PatientAppointmentPageFromJSONTyped,
  PatientAppointmentPageToJSON,
  PatientAppointmentPageToJSONTyped,
  PatientAppointmentStatusEnum,
  PatientAppointmentToJSON,
  PatientAppointmentToJSONTyped,
  PlatformAccessFromJSON,
  PlatformAccessFromJSONTyped,
  PlatformAccessRoleEnum,
  PlatformAccessToJSON,
  PlatformAccessToJSONTyped,
  PlatformApi,
  PlatformAuditEntryFromJSON,
  PlatformAuditEntryFromJSONTyped,
  PlatformAuditEntryReasonEnum,
  PlatformAuditEntryStatusEnum,
  PlatformAuditEntryToJSON,
  PlatformAuditEntryToJSONTyped,
  PlatformAuditPageFromJSON,
  PlatformAuditPageFromJSONTyped,
  PlatformAuditPageToJSON,
  PlatformAuditPageToJSONTyped,
  PlatformClinicFromJSON,
  PlatformClinicFromJSONTyped,
  PlatformClinicModerationStatusEnum,
  PlatformClinicPageFromJSON,
  PlatformClinicPageFromJSONTyped,
  PlatformClinicPageToJSON,
  PlatformClinicPageToJSONTyped,
  PlatformClinicToJSON,
  PlatformClinicToJSONTyped,
  PlatformModerationUpdateFromJSON,
  PlatformModerationUpdateFromJSONTyped,
  PlatformModerationUpdateReasonEnum,
  PlatformModerationUpdateStatusEnum,
  PlatformModerationUpdateToJSON,
  PlatformModerationUpdateToJSONTyped,
  PlatformOverviewFromJSON,
  PlatformOverviewFromJSONTyped,
  PlatformOverviewToJSON,
  PlatformOverviewToJSONTyped,
  ProfileUpdateFromJSON,
  ProfileUpdateFromJSONTyped,
  ProfileUpdateLanguageEnum,
  ProfileUpdateToJSON,
  ProfileUpdateToJSONTyped,
  PublicClinicFromJSON,
  PublicClinicFromJSONTyped,
  PublicClinicQueuePolicyEnum,
  PublicClinicSummaryFromJSON,
  PublicClinicSummaryFromJSONTyped,
  PublicClinicSummaryToJSON,
  PublicClinicSummaryToJSONTyped,
  PublicClinicToJSON,
  PublicClinicToJSONTyped,
  PublicSlotFromJSON,
  PublicSlotFromJSONTyped,
  PublicSlotKindEnum,
  PublicSlotPageFromJSON,
  PublicSlotPageFromJSONTyped,
  PublicSlotPageToJSON,
  PublicSlotPageToJSONTyped,
  PublicSlotToJSON,
  PublicSlotToJSONTyped,
  PushApi,
  PushConfigurationFromJSON,
  PushConfigurationFromJSONTyped,
  PushConfigurationToJSON,
  PushConfigurationToJSONTyped,
  PushDisableFromJSON,
  PushDisableFromJSONTyped,
  PushDisableToJSON,
  PushDisableToJSONTyped,
  PushInstallationFromJSON,
  PushInstallationFromJSONTyped,
  PushInstallationLanguageEnum,
  PushInstallationToJSON,
  PushInstallationToJSONTyped,
  PushInstallationTransportEnum,
  PushTestFromJSON,
  PushTestFromJSONTyped,
  PushTestReceiptFromJSON,
  PushTestReceiptFromJSONTyped,
  PushTestReceiptToJSON,
  PushTestReceiptToJSONTyped,
  PushTestToJSON,
  PushTestToJSONTyped,
  QueueApi,
  ReceptionApi,
  RequiredError,
  ResponseError,
  SlotCreateFromJSON,
  SlotCreateFromJSONTyped,
  SlotCreateKindEnum,
  SlotCreateToJSON,
  SlotCreateToJSONTyped,
  StaffApi,
  StaffAppointmentFromJSON,
  StaffAppointmentFromJSONTyped,
  StaffAppointmentPageFromJSON,
  StaffAppointmentPageFromJSONTyped,
  StaffAppointmentPageToJSON,
  StaffAppointmentPageToJSONTyped,
  StaffAppointmentToJSON,
  StaffAppointmentToJSONTyped,
  StaffClinicQueueFromJSON,
  StaffClinicQueueFromJSONTyped,
  StaffClinicQueueQueuePolicyEnum,
  StaffClinicQueueToJSON,
  StaffClinicQueueToJSONTyped,
  StaffInvitationFromJSON,
  StaffInvitationFromJSONTyped,
  StaffInvitationRoleEnum,
  StaffInvitationStatusEnum,
  StaffInvitationToJSON,
  StaffInvitationToJSONTyped,
  StaffMemberFromJSON,
  StaffMemberFromJSONTyped,
  StaffMemberRoleEnum,
  StaffMemberToJSON,
  StaffMemberToJSONTyped,
  StaffPageFromJSON,
  StaffPageFromJSONTyped,
  StaffPageToJSON,
  StaffPageToJSONTyped,
  SystemApi,
  TextApiResponse,
  UsageBatchFromJSON,
  UsageBatchFromJSONTyped,
  UsageBatchToJSON,
  UsageBatchToJSONTyped,
  UsageEventActionEnum,
  UsageEventCampaignEnum,
  UsageEventDeviceEnum,
  UsageEventEventEnum,
  UsageEventFromJSON,
  UsageEventFromJSONTyped,
  UsageEventLanguageEnum,
  UsageEventModeEnum,
  UsageEventOutcomeEnum,
  UsageEventPlatformEnum,
  UsageEventScreenEnum,
  UsageEventToJSON,
  UsageEventToJSONTyped,
  UserFromJSON,
  UserFromJSONTyped,
  UserLanguageEnum,
  UserToJSON,
  UserToJSONTyped,
  VideoAdmissionFromJSON,
  VideoAdmissionFromJSONTyped,
  VideoAdmissionToJSON,
  VideoAdmissionToJSONTyped,
  VideoApi,
  VideoEndFromJSON,
  VideoEndFromJSONTyped,
  VideoEndToJSON,
  VideoEndToJSONTyped,
  VideoIceServerFromJSON,
  VideoIceServerFromJSONTyped,
  VideoIceServerToJSON,
  VideoIceServerToJSONTyped,
  VideoRequestFromJSON,
  VideoRequestFromJSONTyped,
  VideoRequestToJSON,
  VideoRequestToJSONTyped,
  VideoSessionConnectivityEnum,
  VideoSessionFromJSON,
  VideoSessionFromJSONTyped,
  VideoSessionParticipantEnum,
  VideoSessionRefreshAfterSecondsEnum,
  VideoSessionStateEnum,
  VideoSessionToJSON,
  VideoSessionToJSONTyped,
  VideoSignalCreateFromJSON,
  VideoSignalCreateFromJSONTyped,
  VideoSignalCreateKindEnum,
  VideoSignalCreateToJSON,
  VideoSignalCreateToJSONTyped,
  VideoSignalFromJSON,
  VideoSignalFromJSONTyped,
  VideoSignalKindEnum,
  VideoSignalPageFromJSON,
  VideoSignalPageFromJSONTyped,
  VideoSignalPageToJSON,
  VideoSignalPageToJSONTyped,
  VideoSignalReceiptFromJSON,
  VideoSignalReceiptFromJSONTyped,
  VideoSignalReceiptToJSON,
  VideoSignalReceiptToJSONTyped,
  VideoSignalToJSON,
  VideoSignalToJSONTyped,
  VoidApiResponse,
  WebPushRegistrationFromJSON,
  WebPushRegistrationFromJSONTyped,
  WebPushRegistrationLanguageEnum,
  WebPushRegistrationToJSON,
  WebPushRegistrationToJSONTyped,
  anyToJSON,
  canConsumeForm,
  exists,
  instanceOfAccount,
  instanceOfActionResult,
  instanceOfAiAnswerProductArguments,
  instanceOfAiBridgeRequest,
  instanceOfAiBridgeRequestChoicesInner,
  instanceOfAiClarifyArguments,
  instanceOfAiFindSlotsArguments,
  instanceOfAiPlan,
  instanceOfAiPrepareBookingArguments,
  instanceOfAiProviderDisclosure,
  instanceOfAiReadScheduleArguments,
  instanceOfAiToolArguments,
  instanceOfAndroidPushRegistration,
  instanceOfApiError,
  instanceOfAppointmentClinic,
  instanceOfAppointmentCreate,
  instanceOfAppointmentPatientContact,
  instanceOfAppointmentPractitioner,
  instanceOfArrivalRequest,
  instanceOfBookingConfirmation,
  instanceOfBookingPhoneLookup,
  instanceOfCalendlyAuthorization,
  instanceOfCalendlyConnectComplete,
  instanceOfCalendlyConnectStart,
  instanceOfCalendlyConnection,
  instanceOfCalendlyDisconnect,
  instanceOfCheckInConfirmation,
  instanceOfClinicBookingLookup,
  instanceOfClinicBookingRejection,
  instanceOfClinicCancellation,
  instanceOfClinicCreate,
  instanceOfClinicMembership,
  instanceOfClinicPatientContact,
  instanceOfClinicQueue,
  instanceOfClinicQueueMoveNext,
  instanceOfClinicQueueSettings,
  instanceOfClinicQueueUpdate,
  instanceOfClinicSlotReplacement,
  instanceOfConsultationComplete,
  instanceOfConsultationStart,
  instanceOfDirectoryPage,
  instanceOfDirectoryProfile,
  instanceOfDirectorySettings,
  instanceOfDirectoryUpdate,
  instanceOfEventsAccepted,
  instanceOfHealth,
  instanceOfInboxNotification,
  instanceOfInvitationAccept,
  instanceOfInvitationCreate,
  instanceOfInvitationCreated,
  instanceOfInvitationPreview,
  instanceOfInvitationsPage,
  instanceOfManagedSlot,
  instanceOfManagedSlotPage,
  instanceOfMyAppointmentQueue,
  instanceOfNotificationClinic,
  instanceOfNotificationPage,
  instanceOfNotificationRead,
  instanceOfOfficeAppointment,
  instanceOfOfficeAppointmentCreate,
  instanceOfOfficeAppointmentPage,
  instanceOfPatientAppointment,
  instanceOfPatientAppointmentPage,
  instanceOfPlatformAccess,
  instanceOfPlatformAuditEntry,
  instanceOfPlatformAuditPage,
  instanceOfPlatformClinic,
  instanceOfPlatformClinicPage,
  instanceOfPlatformModerationUpdate,
  instanceOfPlatformOverview,
  instanceOfProfileUpdate,
  instanceOfPublicClinic,
  instanceOfPublicClinicSummary,
  instanceOfPublicSlot,
  instanceOfPublicSlotPage,
  instanceOfPushConfiguration,
  instanceOfPushDisable,
  instanceOfPushInstallation,
  instanceOfPushTest,
  instanceOfPushTestReceipt,
  instanceOfSlotCreate,
  instanceOfStaffAppointment,
  instanceOfStaffAppointmentPage,
  instanceOfStaffClinicQueue,
  instanceOfStaffInvitation,
  instanceOfStaffMember,
  instanceOfStaffPage,
  instanceOfUsageBatch,
  instanceOfUsageEvent,
  instanceOfUser,
  instanceOfVideoAdmission,
  instanceOfVideoEnd,
  instanceOfVideoIceServer,
  instanceOfVideoRequest,
  instanceOfVideoSession,
  instanceOfVideoSignal,
  instanceOfVideoSignalCreate,
  instanceOfVideoSignalPage,
  instanceOfVideoSignalReceipt,
  instanceOfWebPushRegistration,
  mapValues,
  parseContentDispositionFilename,
  parseDate,
  parseDateTime,
  querystring,
  serializeDate,
  serializeDateTime
};
