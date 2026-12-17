// Generated from spec/openapi.yaml. Do not edit.
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// node_modules/ajv/dist/runtime/ucs2length.js
var require_ucs2length = __commonJS({
  "node_modules/ajv/dist/runtime/ucs2length.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function ucs2length(str) {
      const len = str.length;
      let length = 0;
      let pos = 0;
      let value;
      while (pos < len) {
        length++;
        value = str.charCodeAt(pos++);
        if (value >= 55296 && value <= 56319 && pos < len) {
          value = str.charCodeAt(pos);
          if ((value & 64512) === 56320)
            pos++;
        }
      }
      return length;
    }
    exports.default = ucs2length;
    ucs2length.code = 'require("ajv/dist/runtime/ucs2length").default';
  }
});

// staff-clinic-queue.mjs
var validate = validate10;
var staff_clinic_queue_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["queue", "arrivalRequests", "appointments", "nextAfter"], "properties": { "queue": { "type": "object", "additionalProperties": false, "required": ["clinicDay", "waiting", "inConsultation", "generatedAt", "refreshAfterSeconds"], "properties": { "clinicDay": { "type": "string", "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, "waiting": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991, "description": "Confirmed-present clinic patients, including office/walk-in records; excludes absent reservations and private identities." }, "inConsultation": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991 }, "generatedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "refreshAfterSeconds": { "type": "integer", "enum": [15] }, "policy": { "type": "string", "enum": ["arrival", "managed"] } } }, "arrivalRequests": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991, "description": "Clinic-wide unconfirmed current-day physical arrival requests. These are not public waiting counts." }, "appointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["appointment", "patient"], "properties": { "appointment": { "type": "object", "additionalProperties": false, "required": ["id", "slotId", "clinic", "practitioner", "startsAt", "endsAt", "kind", "status", "practitionerAvailable"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinic": { "type": "object", "additionalProperties": false, "description": "Deliberate public contact/location snapshot at booking, never the private workspace/account profile.", "required": ["clinicId", "slug", "name", "nameAr", "location", "locationAr", "publicPhone", "publicEmail", "timezone"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "pattern": "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "additionalPublicPhones": { "type": "array", "maxItems": 4, "uniqueItems": true, "description": "Optional additional owner-published clinic numbers. The legacy publicPhone stays the primary number; absent means unchanged on older profile writes.", "items": { "type": "string", "minLength": 1, "maxLength": 30, "pattern": "^(?=.*[0-9])[0-9+() .-]+$" } }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, "timezone": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "status": { "type": "string", "description": "Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged.", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "arrivalRequestedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First patient arrival request; optional for pre-arrival API compatibility." }, "checkedInAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First staff-confirmed physical arrival; optional for pre-arrival API compatibility." }, "practitionerAvailable": { "type": "boolean", "description": "Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared." }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First clinic booking confirmation, distinct from physical arrival. Missing/null means reserved without recorded clinic confirmation." }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } } }, "patient": { "type": "object", "additionalProperties": false, "required": ["name", "email", "phone"], "properties": { "name": { "type": "string", "maxLength": 100 }, "email": { "type": "string", "minLength": 3, "maxLength": 254, "pattern": "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, "phone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" } } }, "canManageConsultation": { "type": "boolean", "description": "Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions." }, "canConfirmBooking": { "type": "boolean", "description": "Current owner/office-assistant capability hint; server rechecks all writes." }, "canRejectBooking": { "type": "boolean" }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true } } } }, "nextAfter": { "type": "string", "nullable": true, "maxLength": 128, "pattern": "^[A-Za-z0-9_-]+$" }, "officeAppointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["id", "clinicId", "slotId", "source", "contact", "practitioner", "startsAt", "endsAt", "timezone", "status", "bookingConfirmedAt", "checkedInAt", "canManageConsultation"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "source": { "type": "string", "enum": ["office", "walk_in"] }, "contact": { "type": "object", "additionalProperties": false, "required": ["name", "phone"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100, "pattern": "\\S" }, "phone": { "type": "string", "minLength": 8, "maxLength": 16, "pattern": "^\\+[1-9][0-9]{6,14}$", "description": "Private clinic contact, never AI context or analytics. No SMS ownership verification in early access." } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "timezone": { "type": "string", "maxLength": 64 }, "status": { "type": "string", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "checkedInAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true }, "canManageConsultation": { "type": "boolean" }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } }, "description": "Private clinic-owned office/walk-in record. It is not a Firebase user, a patient-owned appointment or a public queue entry." } }, "queuePolicy": { "type": "string", "enum": ["arrival", "managed"] }, "queueRevision": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740990 } }, "description": "Current staff-authorized merged page of registered/office visits; both arrays share queue ordering and nextAfter pagination. Contacts never enter the public queue projection." };
var pattern0 = new RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u");
var pattern1 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern3 = new RegExp("^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
var pattern4 = new RegExp("^[0-9+() .-]*$", "u");
var pattern5 = new RegExp("^(?=.*[0-9])[0-9+() .-]+$", "u");
var pattern6 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
var pattern7 = new RegExp("^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$", "u");
var pattern9 = new RegExp("^[A-Za-z0-9_-]+$", "u");
var pattern12 = new RegExp("\\S", "u");
var pattern13 = new RegExp("^\\+[1-9][0-9]{6,14}$", "u");
var func2 = Object.prototype.hasOwnProperty;
var func4 = require_ucs2length().default;
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.queue === void 0 && (missing0 = "queue") || data.arrivalRequests === void 0 && (missing0 = "arrivalRequests") || data.appointments === void 0 && (missing0 = "appointments") || data.nextAfter === void 0 && (missing0 = "nextAfter")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "queue" || key0 === "arrivalRequests" || key0 === "appointments" || key0 === "nextAfter" || key0 === "officeAppointments" || key0 === "queuePolicy" || key0 === "queueRevision")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.queue !== void 0) {
            let data0 = data.queue;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (data0 && typeof data0 == "object" && !Array.isArray(data0)) {
                let missing1;
                if (data0.clinicDay === void 0 && (missing1 = "clinicDay") || data0.waiting === void 0 && (missing1 = "waiting") || data0.inConsultation === void 0 && (missing1 = "inConsultation") || data0.generatedAt === void 0 && (missing1 = "generatedAt") || data0.refreshAfterSeconds === void 0 && (missing1 = "refreshAfterSeconds")) {
                  validate10.errors = [{ instancePath: instancePath + "/queue", schemaPath: "#/properties/queue/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                  return false;
                } else {
                  const _errs4 = errors;
                  for (const key1 in data0) {
                    if (!(key1 === "clinicDay" || key1 === "waiting" || key1 === "inConsultation" || key1 === "generatedAt" || key1 === "refreshAfterSeconds" || key1 === "policy")) {
                      validate10.errors = [{ instancePath: instancePath + "/queue", schemaPath: "#/properties/queue/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                      return false;
                      break;
                    }
                  }
                  if (_errs4 === errors) {
                    if (data0.clinicDay !== void 0) {
                      let data1 = data0.clinicDay;
                      const _errs5 = errors;
                      if (errors === _errs5) {
                        if (typeof data1 === "string") {
                          if (!pattern0.test(data1)) {
                            validate10.errors = [{ instancePath: instancePath + "/queue/clinicDay", schemaPath: "#/properties/queue/properties/clinicDay/pattern", keyword: "pattern", params: { pattern: "^[0-9]{4}-[0-9]{2}-[0-9]{2}$" }, message: 'must match pattern "^[0-9]{4}-[0-9]{2}-[0-9]{2}$"' }];
                            return false;
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/queue/clinicDay", schemaPath: "#/properties/queue/properties/clinicDay/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                          return false;
                        }
                      }
                      var valid1 = _errs5 === errors;
                    } else {
                      var valid1 = true;
                    }
                    if (valid1) {
                      if (data0.waiting !== void 0) {
                        let data2 = data0.waiting;
                        const _errs7 = errors;
                        if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                          validate10.errors = [{ instancePath: instancePath + "/queue/waiting", schemaPath: "#/properties/queue/properties/waiting/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                          return false;
                        }
                        if (errors === _errs7) {
                          if (typeof data2 == "number" && isFinite(data2)) {
                            if (data2 > 9007199254740991 || isNaN(data2)) {
                              validate10.errors = [{ instancePath: instancePath + "/queue/waiting", schemaPath: "#/properties/queue/properties/waiting/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                              return false;
                            } else {
                              if (data2 < 0 || isNaN(data2)) {
                                validate10.errors = [{ instancePath: instancePath + "/queue/waiting", schemaPath: "#/properties/queue/properties/waiting/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                                return false;
                              }
                            }
                          }
                        }
                        var valid1 = _errs7 === errors;
                      } else {
                        var valid1 = true;
                      }
                      if (valid1) {
                        if (data0.inConsultation !== void 0) {
                          let data3 = data0.inConsultation;
                          const _errs9 = errors;
                          if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
                            validate10.errors = [{ instancePath: instancePath + "/queue/inConsultation", schemaPath: "#/properties/queue/properties/inConsultation/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                            return false;
                          }
                          if (errors === _errs9) {
                            if (typeof data3 == "number" && isFinite(data3)) {
                              if (data3 > 9007199254740991 || isNaN(data3)) {
                                validate10.errors = [{ instancePath: instancePath + "/queue/inConsultation", schemaPath: "#/properties/queue/properties/inConsultation/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                return false;
                              } else {
                                if (data3 < 0 || isNaN(data3)) {
                                  validate10.errors = [{ instancePath: instancePath + "/queue/inConsultation", schemaPath: "#/properties/queue/properties/inConsultation/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                                  return false;
                                }
                              }
                            }
                          }
                          var valid1 = _errs9 === errors;
                        } else {
                          var valid1 = true;
                        }
                        if (valid1) {
                          if (data0.generatedAt !== void 0) {
                            let data4 = data0.generatedAt;
                            const _errs11 = errors;
                            if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
                              validate10.errors = [{ instancePath: instancePath + "/queue/generatedAt", schemaPath: "#/properties/queue/properties/generatedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                              return false;
                            }
                            if (errors === _errs11) {
                              if (typeof data4 == "number" && isFinite(data4)) {
                                if (data4 > 9007199254740991 || isNaN(data4)) {
                                  validate10.errors = [{ instancePath: instancePath + "/queue/generatedAt", schemaPath: "#/properties/queue/properties/generatedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                  return false;
                                } else {
                                  if (data4 < 1 || isNaN(data4)) {
                                    validate10.errors = [{ instancePath: instancePath + "/queue/generatedAt", schemaPath: "#/properties/queue/properties/generatedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                    return false;
                                  }
                                }
                              }
                            }
                            var valid1 = _errs11 === errors;
                          } else {
                            var valid1 = true;
                          }
                          if (valid1) {
                            if (data0.refreshAfterSeconds !== void 0) {
                              let data5 = data0.refreshAfterSeconds;
                              const _errs13 = errors;
                              if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
                                validate10.errors = [{ instancePath: instancePath + "/queue/refreshAfterSeconds", schemaPath: "#/properties/queue/properties/refreshAfterSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (!(data5 === 15)) {
                                validate10.errors = [{ instancePath: instancePath + "/queue/refreshAfterSeconds", schemaPath: "#/properties/queue/properties/refreshAfterSeconds/enum", keyword: "enum", params: { allowedValues: schema11.properties.queue.properties.refreshAfterSeconds.enum }, message: "must be equal to one of the allowed values" }];
                                return false;
                              }
                              var valid1 = _errs13 === errors;
                            } else {
                              var valid1 = true;
                            }
                            if (valid1) {
                              if (data0.policy !== void 0) {
                                let data6 = data0.policy;
                                const _errs15 = errors;
                                if (typeof data6 !== "string") {
                                  validate10.errors = [{ instancePath: instancePath + "/queue/policy", schemaPath: "#/properties/queue/properties/policy/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                                if (!(data6 === "arrival" || data6 === "managed")) {
                                  validate10.errors = [{ instancePath: instancePath + "/queue/policy", schemaPath: "#/properties/queue/properties/policy/enum", keyword: "enum", params: { allowedValues: schema11.properties.queue.properties.policy.enum }, message: "must be equal to one of the allowed values" }];
                                  return false;
                                }
                                var valid1 = _errs15 === errors;
                              } else {
                                var valid1 = true;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/queue", schemaPath: "#/properties/queue/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.arrivalRequests !== void 0) {
              let data7 = data.arrivalRequests;
              const _errs17 = errors;
              if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
                validate10.errors = [{ instancePath: instancePath + "/arrivalRequests", schemaPath: "#/properties/arrivalRequests/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs17) {
                if (typeof data7 == "number" && isFinite(data7)) {
                  if (data7 > 9007199254740991 || isNaN(data7)) {
                    validate10.errors = [{ instancePath: instancePath + "/arrivalRequests", schemaPath: "#/properties/arrivalRequests/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data7 < 0 || isNaN(data7)) {
                      validate10.errors = [{ instancePath: instancePath + "/arrivalRequests", schemaPath: "#/properties/arrivalRequests/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs17 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.appointments !== void 0) {
                let data8 = data.appointments;
                const _errs19 = errors;
                if (errors === _errs19) {
                  if (Array.isArray(data8)) {
                    if (data8.length > 50) {
                      validate10.errors = [{ instancePath: instancePath + "/appointments", schemaPath: "#/properties/appointments/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
                      return false;
                    } else {
                      var valid2 = true;
                      const len0 = data8.length;
                      for (let i0 = 0; i0 < len0; i0++) {
                        let data9 = data8[i0];
                        const _errs21 = errors;
                        if (errors === _errs21) {
                          if (data9 && typeof data9 == "object" && !Array.isArray(data9)) {
                            let missing2;
                            if (data9.appointment === void 0 && (missing2 = "appointment") || data9.patient === void 0 && (missing2 = "patient")) {
                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                              return false;
                            } else {
                              const _errs23 = errors;
                              for (const key2 in data9) {
                                if (!(key2 === "appointment" || key2 === "patient" || key2 === "canManageConsultation" || key2 === "canConfirmBooking" || key2 === "canRejectBooking" || key2 === "queueRank")) {
                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                  return false;
                                  break;
                                }
                              }
                              if (_errs23 === errors) {
                                if (data9.appointment !== void 0) {
                                  let data10 = data9.appointment;
                                  const _errs24 = errors;
                                  if (errors === _errs24) {
                                    if (data10 && typeof data10 == "object" && !Array.isArray(data10)) {
                                      let missing3;
                                      if (data10.id === void 0 && (missing3 = "id") || data10.slotId === void 0 && (missing3 = "slotId") || data10.clinic === void 0 && (missing3 = "clinic") || data10.practitioner === void 0 && (missing3 = "practitioner") || data10.startsAt === void 0 && (missing3 = "startsAt") || data10.endsAt === void 0 && (missing3 = "endsAt") || data10.kind === void 0 && (missing3 = "kind") || data10.status === void 0 && (missing3 = "status") || data10.practitionerAvailable === void 0 && (missing3 = "practitionerAvailable")) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                        return false;
                                      } else {
                                        const _errs26 = errors;
                                        for (const key3 in data10) {
                                          if (!func2.call(schema11.properties.appointments.items.properties.appointment.properties, key3)) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                            return false;
                                            break;
                                          }
                                        }
                                        if (_errs26 === errors) {
                                          if (data10.id !== void 0) {
                                            let data11 = data10.id;
                                            const _errs27 = errors;
                                            if (errors === _errs27) {
                                              if (typeof data11 === "string") {
                                                if (!pattern1.test(data11)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/id", schemaPath: "#/properties/appointments/items/properties/appointment/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                                  return false;
                                                }
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/id", schemaPath: "#/properties/appointments/items/properties/appointment/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                            }
                                            var valid4 = _errs27 === errors;
                                          } else {
                                            var valid4 = true;
                                          }
                                          if (valid4) {
                                            if (data10.slotId !== void 0) {
                                              let data12 = data10.slotId;
                                              const _errs29 = errors;
                                              if (errors === _errs29) {
                                                if (typeof data12 === "string") {
                                                  if (!pattern1.test(data12)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/slotId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                                    return false;
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/slotId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid4 = _errs29 === errors;
                                            } else {
                                              var valid4 = true;
                                            }
                                            if (valid4) {
                                              if (data10.clinic !== void 0) {
                                                let data13 = data10.clinic;
                                                const _errs31 = errors;
                                                if (errors === _errs31) {
                                                  if (data13 && typeof data13 == "object" && !Array.isArray(data13)) {
                                                    let missing4;
                                                    if (data13.clinicId === void 0 && (missing4 = "clinicId") || data13.slug === void 0 && (missing4 = "slug") || data13.name === void 0 && (missing4 = "name") || data13.nameAr === void 0 && (missing4 = "nameAr") || data13.location === void 0 && (missing4 = "location") || data13.locationAr === void 0 && (missing4 = "locationAr") || data13.publicPhone === void 0 && (missing4 = "publicPhone") || data13.publicEmail === void 0 && (missing4 = "publicEmail") || data13.timezone === void 0 && (missing4 = "timezone")) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                      return false;
                                                    } else {
                                                      const _errs33 = errors;
                                                      for (const key4 in data13) {
                                                        if (!func2.call(schema11.properties.appointments.items.properties.appointment.properties.clinic.properties, key4)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                                          return false;
                                                          break;
                                                        }
                                                      }
                                                      if (_errs33 === errors) {
                                                        if (data13.clinicId !== void 0) {
                                                          let data14 = data13.clinicId;
                                                          const _errs34 = errors;
                                                          if (!(typeof data14 == "number" && (!(data14 % 1) && !isNaN(data14)) && isFinite(data14))) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                            return false;
                                                          }
                                                          if (errors === _errs34) {
                                                            if (typeof data14 == "number" && isFinite(data14)) {
                                                              if (data14 > 9007199254740991 || isNaN(data14)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                return false;
                                                              } else {
                                                                if (data14 < 1 || isNaN(data14)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                  return false;
                                                                }
                                                              }
                                                            }
                                                          }
                                                          var valid5 = _errs34 === errors;
                                                        } else {
                                                          var valid5 = true;
                                                        }
                                                        if (valid5) {
                                                          if (data13.slug !== void 0) {
                                                            let data15 = data13.slug;
                                                            const _errs36 = errors;
                                                            if (errors === _errs36) {
                                                              if (typeof data15 === "string") {
                                                                if (!pattern3.test(data15)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/slug", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/slug/pattern", keyword: "pattern", params: { pattern: "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, message: 'must match pattern "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"' }];
                                                                  return false;
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/slug", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid5 = _errs36 === errors;
                                                          } else {
                                                            var valid5 = true;
                                                          }
                                                          if (valid5) {
                                                            if (data13.name !== void 0) {
                                                              let data16 = data13.name;
                                                              const _errs38 = errors;
                                                              if (errors === _errs38) {
                                                                if (typeof data16 === "string") {
                                                                  if (func4(data16) > 100) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                    return false;
                                                                  } else {
                                                                    if (func4(data16) < 2) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                } else {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                  return false;
                                                                }
                                                              }
                                                              var valid5 = _errs38 === errors;
                                                            } else {
                                                              var valid5 = true;
                                                            }
                                                            if (valid5) {
                                                              if (data13.nameAr !== void 0) {
                                                                let data17 = data13.nameAr;
                                                                const _errs40 = errors;
                                                                if (errors === _errs40) {
                                                                  if (typeof data17 === "string") {
                                                                    if (func4(data17) > 100) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                      return false;
                                                                    }
                                                                  } else {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                  }
                                                                }
                                                                var valid5 = _errs40 === errors;
                                                              } else {
                                                                var valid5 = true;
                                                              }
                                                              if (valid5) {
                                                                if (data13.location !== void 0) {
                                                                  let data18 = data13.location;
                                                                  const _errs42 = errors;
                                                                  if (errors === _errs42) {
                                                                    if (typeof data18 === "string") {
                                                                      if (func4(data18) > 160) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                                        return false;
                                                                      } else {
                                                                        if (func4(data18) < 2) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                    } else {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                  var valid5 = _errs42 === errors;
                                                                } else {
                                                                  var valid5 = true;
                                                                }
                                                                if (valid5) {
                                                                  if (data13.locationAr !== void 0) {
                                                                    let data19 = data13.locationAr;
                                                                    const _errs44 = errors;
                                                                    if (errors === _errs44) {
                                                                      if (typeof data19 === "string") {
                                                                        if (func4(data19) > 160) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                                          return false;
                                                                        }
                                                                      } else {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                        return false;
                                                                      }
                                                                    }
                                                                    var valid5 = _errs44 === errors;
                                                                  } else {
                                                                    var valid5 = true;
                                                                  }
                                                                  if (valid5) {
                                                                    if (data13.publicPhone !== void 0) {
                                                                      let data20 = data13.publicPhone;
                                                                      const _errs46 = errors;
                                                                      if (errors === _errs46) {
                                                                        if (typeof data20 === "string") {
                                                                          if (func4(data20) > 30) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                                            return false;
                                                                          } else {
                                                                            if (!pattern4.test(data20)) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                                              return false;
                                                                            }
                                                                          }
                                                                        } else {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                      var valid5 = _errs46 === errors;
                                                                    } else {
                                                                      var valid5 = true;
                                                                    }
                                                                    if (valid5) {
                                                                      if (data13.additionalPublicPhones !== void 0) {
                                                                        let data21 = data13.additionalPublicPhones;
                                                                        const _errs48 = errors;
                                                                        if (errors === _errs48) {
                                                                          if (Array.isArray(data21)) {
                                                                            if (data21.length > 4) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                                                              return false;
                                                                            } else {
                                                                              var valid6 = true;
                                                                              const len1 = data21.length;
                                                                              for (let i1 = 0; i1 < len1; i1++) {
                                                                                let data22 = data21[i1];
                                                                                const _errs50 = errors;
                                                                                if (errors === _errs50) {
                                                                                  if (typeof data22 === "string") {
                                                                                    if (func4(data22) > 30) {
                                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                                                      return false;
                                                                                    } else {
                                                                                      if (func4(data22) < 1) {
                                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                        return false;
                                                                                      } else {
                                                                                        if (!pattern5.test(data22)) {
                                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/pattern", keyword: "pattern", params: { pattern: "^(?=.*[0-9])[0-9+() .-]+$" }, message: 'must match pattern "^(?=.*[0-9])[0-9+() .-]+$"' }];
                                                                                          return false;
                                                                                        }
                                                                                      }
                                                                                    }
                                                                                  } else {
                                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                    return false;
                                                                                  }
                                                                                }
                                                                                var valid6 = _errs50 === errors;
                                                                                if (!valid6) {
                                                                                  break;
                                                                                }
                                                                              }
                                                                              if (valid6) {
                                                                                let i2 = data21.length;
                                                                                let j0;
                                                                                if (i2 > 1) {
                                                                                  const indices0 = {};
                                                                                  for (; i2--; ) {
                                                                                    let item0 = data21[i2];
                                                                                    if (typeof item0 !== "string") {
                                                                                      continue;
                                                                                    }
                                                                                    if (typeof indices0[item0] == "number") {
                                                                                      j0 = indices0[item0];
                                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/uniqueItems", keyword: "uniqueItems", params: { i: i2, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i2 + " are identical)" }];
                                                                                      return false;
                                                                                      break;
                                                                                    }
                                                                                    indices0[item0] = i2;
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                          } else {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                            return false;
                                                                          }
                                                                        }
                                                                        var valid5 = _errs48 === errors;
                                                                      } else {
                                                                        var valid5 = true;
                                                                      }
                                                                      if (valid5) {
                                                                        if (data13.publicEmail !== void 0) {
                                                                          let data23 = data13.publicEmail;
                                                                          const _errs52 = errors;
                                                                          if (errors === _errs52) {
                                                                            if (typeof data23 === "string") {
                                                                              if (func4(data23) > 254) {
                                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                                                return false;
                                                                              } else {
                                                                                if (!pattern6.test(data23)) {
                                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                                                  return false;
                                                                                }
                                                                              }
                                                                            } else {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                              return false;
                                                                            }
                                                                          }
                                                                          var valid5 = _errs52 === errors;
                                                                        } else {
                                                                          var valid5 = true;
                                                                        }
                                                                        if (valid5) {
                                                                          if (data13.timezone !== void 0) {
                                                                            let data24 = data13.timezone;
                                                                            const _errs54 = errors;
                                                                            if (errors === _errs54) {
                                                                              if (typeof data24 === "string") {
                                                                                if (func4(data24) > 100) {
                                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                                  return false;
                                                                                } else {
                                                                                  if (func4(data24) < 1) {
                                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                    return false;
                                                                                  }
                                                                                }
                                                                              } else {
                                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                              }
                                                                            }
                                                                            var valid5 = _errs54 === errors;
                                                                          } else {
                                                                            var valid5 = true;
                                                                          }
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                    return false;
                                                  }
                                                }
                                                var valid4 = _errs31 === errors;
                                              } else {
                                                var valid4 = true;
                                              }
                                              if (valid4) {
                                                if (data10.practitioner !== void 0) {
                                                  let data25 = data10.practitioner;
                                                  const _errs56 = errors;
                                                  if (errors === _errs56) {
                                                    if (data25 && typeof data25 == "object" && !Array.isArray(data25)) {
                                                      let missing5;
                                                      if (data25.publicName === void 0 && (missing5 = "publicName") || data25.publicNameAr === void 0 && (missing5 = "publicNameAr")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" }];
                                                        return false;
                                                      } else {
                                                        const _errs58 = errors;
                                                        for (const key5 in data25) {
                                                          if (!(key5 === "publicName" || key5 === "publicNameAr")) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" }];
                                                            return false;
                                                            break;
                                                          }
                                                        }
                                                        if (_errs58 === errors) {
                                                          if (data25.publicName !== void 0) {
                                                            let data26 = data25.publicName;
                                                            const _errs59 = errors;
                                                            if (errors === _errs59) {
                                                              if (typeof data26 === "string") {
                                                                if (func4(data26) > 100) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                  return false;
                                                                } else {
                                                                  if (func4(data26) < 2) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                    return false;
                                                                  }
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid8 = _errs59 === errors;
                                                          } else {
                                                            var valid8 = true;
                                                          }
                                                          if (valid8) {
                                                            if (data25.publicNameAr !== void 0) {
                                                              let data27 = data25.publicNameAr;
                                                              const _errs61 = errors;
                                                              if (errors === _errs61) {
                                                                if (typeof data27 === "string") {
                                                                  if (func4(data27) > 100) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                    return false;
                                                                  }
                                                                } else {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                  return false;
                                                                }
                                                              }
                                                              var valid8 = _errs61 === errors;
                                                            } else {
                                                              var valid8 = true;
                                                            }
                                                          }
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid4 = _errs56 === errors;
                                                } else {
                                                  var valid4 = true;
                                                }
                                                if (valid4) {
                                                  if (data10.startsAt !== void 0) {
                                                    let data28 = data10.startsAt;
                                                    const _errs63 = errors;
                                                    if (!(typeof data28 == "number" && (!(data28 % 1) && !isNaN(data28)) && isFinite(data28))) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                      return false;
                                                    }
                                                    if (errors === _errs63) {
                                                      if (typeof data28 == "number" && isFinite(data28)) {
                                                        if (data28 > 9007199254740991 || isNaN(data28)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                          return false;
                                                        } else {
                                                          if (data28 < 1 || isNaN(data28)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    }
                                                    var valid4 = _errs63 === errors;
                                                  } else {
                                                    var valid4 = true;
                                                  }
                                                  if (valid4) {
                                                    if (data10.endsAt !== void 0) {
                                                      let data29 = data10.endsAt;
                                                      const _errs65 = errors;
                                                      if (!(typeof data29 == "number" && (!(data29 % 1) && !isNaN(data29)) && isFinite(data29))) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs65) {
                                                        if (typeof data29 == "number" && isFinite(data29)) {
                                                          if (data29 > 9007199254740991 || isNaN(data29)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                            return false;
                                                          } else {
                                                            if (data29 < 1 || isNaN(data29)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      }
                                                      var valid4 = _errs65 === errors;
                                                    } else {
                                                      var valid4 = true;
                                                    }
                                                    if (valid4) {
                                                      if (data10.kind !== void 0) {
                                                        let data30 = data10.kind;
                                                        const _errs67 = errors;
                                                        if (typeof data30 !== "string") {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/kind", schemaPath: "#/properties/appointments/items/properties/appointment/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                        if (!(data30 === "clinic" || data30 === "video")) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/kind", schemaPath: "#/properties/appointments/items/properties/appointment/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                                          return false;
                                                        }
                                                        var valid4 = _errs67 === errors;
                                                      } else {
                                                        var valid4 = true;
                                                      }
                                                      if (valid4) {
                                                        if (data10.status !== void 0) {
                                                          let data31 = data10.status;
                                                          const _errs69 = errors;
                                                          if (typeof data31 !== "string") {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/status", schemaPath: "#/properties/appointments/items/properties/appointment/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                          if (!(data31 === "scheduled" || data31 === "checked_in" || data31 === "in_consultation" || data31 === "completed" || data31 === "cancelled" || data31 === "no_show")) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/status", schemaPath: "#/properties/appointments/items/properties/appointment/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                                            return false;
                                                          }
                                                          var valid4 = _errs69 === errors;
                                                        } else {
                                                          var valid4 = true;
                                                        }
                                                        if (valid4) {
                                                          if (data10.arrivalRequestedAt !== void 0) {
                                                            let data32 = data10.arrivalRequestedAt;
                                                            const _errs71 = errors;
                                                            if (!(typeof data32 == "number" && (!(data32 % 1) && !isNaN(data32)) && isFinite(data32)) && data32 !== null) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                              return false;
                                                            }
                                                            if (errors === _errs71) {
                                                              if (typeof data32 == "number" && isFinite(data32)) {
                                                                if (data32 > 9007199254740991 || isNaN(data32)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                  return false;
                                                                } else {
                                                                  if (data32 < 1 || isNaN(data32)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                    return false;
                                                                  }
                                                                }
                                                              }
                                                            }
                                                            var valid4 = _errs71 === errors;
                                                          } else {
                                                            var valid4 = true;
                                                          }
                                                          if (valid4) {
                                                            if (data10.checkedInAt !== void 0) {
                                                              let data33 = data10.checkedInAt;
                                                              const _errs74 = errors;
                                                              if (!(typeof data33 == "number" && (!(data33 % 1) && !isNaN(data33)) && isFinite(data33)) && data33 !== null) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                return false;
                                                              }
                                                              if (errors === _errs74) {
                                                                if (typeof data33 == "number" && isFinite(data33)) {
                                                                  if (data33 > 9007199254740991 || isNaN(data33)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                    return false;
                                                                  } else {
                                                                    if (data33 < 1 || isNaN(data33)) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                              var valid4 = _errs74 === errors;
                                                            } else {
                                                              var valid4 = true;
                                                            }
                                                            if (valid4) {
                                                              if (data10.practitionerAvailable !== void 0) {
                                                                const _errs77 = errors;
                                                                if (typeof data10.practitionerAvailable !== "boolean") {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitionerAvailable", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                  return false;
                                                                }
                                                                var valid4 = _errs77 === errors;
                                                              } else {
                                                                var valid4 = true;
                                                              }
                                                              if (valid4) {
                                                                if (data10.bookingConfirmedAt !== void 0) {
                                                                  let data35 = data10.bookingConfirmedAt;
                                                                  const _errs79 = errors;
                                                                  if (!(typeof data35 == "number" && (!(data35 % 1) && !isNaN(data35)) && isFinite(data35)) && data35 !== null) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                    return false;
                                                                  }
                                                                  if (errors === _errs79) {
                                                                    if (typeof data35 == "number" && isFinite(data35)) {
                                                                      if (data35 > 9007199254740991 || isNaN(data35)) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                        return false;
                                                                      } else {
                                                                        if (data35 < 1 || isNaN(data35)) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                  var valid4 = _errs79 === errors;
                                                                } else {
                                                                  var valid4 = true;
                                                                }
                                                                if (valid4) {
                                                                  if (data10.cancellation !== void 0) {
                                                                    let data36 = data10.cancellation;
                                                                    const _errs82 = errors;
                                                                    if (errors === _errs82) {
                                                                      if (data36 && typeof data36 == "object" && !Array.isArray(data36)) {
                                                                        let missing6;
                                                                        if (data36.reason === void 0 && (missing6 = "reason") || data36.at === void 0 && (missing6 = "at") || data36.phoneFollowUpRequired === void 0 && (missing6 = "phoneFollowUpRequired")) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/required", keyword: "required", params: { missingProperty: missing6 }, message: "must have required property '" + missing6 + "'" }];
                                                                          return false;
                                                                        } else {
                                                                          const _errs84 = errors;
                                                                          for (const key6 in data36) {
                                                                            if (!(key6 === "reason" || key6 === "at" || key6 === "phoneFollowUpRequired")) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key6 }, message: "must NOT have additional properties" }];
                                                                              return false;
                                                                              break;
                                                                            }
                                                                          }
                                                                          if (_errs84 === errors) {
                                                                            if (data36.reason !== void 0) {
                                                                              let data37 = data36.reason;
                                                                              const _errs85 = errors;
                                                                              if (typeof data37 !== "string") {
                                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                              }
                                                                              if (!(data37 === "clinic_rejected" || data37 === "slot_reassigned")) {
                                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                                                return false;
                                                                              }
                                                                              var valid9 = _errs85 === errors;
                                                                            } else {
                                                                              var valid9 = true;
                                                                            }
                                                                            if (valid9) {
                                                                              if (data36.at !== void 0) {
                                                                                let data38 = data36.at;
                                                                                const _errs87 = errors;
                                                                                if (!(typeof data38 == "number" && (!(data38 % 1) && !isNaN(data38)) && isFinite(data38))) {
                                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                                  return false;
                                                                                }
                                                                                if (errors === _errs87) {
                                                                                  if (typeof data38 == "number" && isFinite(data38)) {
                                                                                    if (data38 > 9007199254740991 || isNaN(data38)) {
                                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                                      return false;
                                                                                    } else {
                                                                                      if (data38 < 1 || isNaN(data38)) {
                                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                                        return false;
                                                                                      }
                                                                                    }
                                                                                  }
                                                                                }
                                                                                var valid9 = _errs87 === errors;
                                                                              } else {
                                                                                var valid9 = true;
                                                                              }
                                                                              if (valid9) {
                                                                                if (data36.phoneFollowUpRequired !== void 0) {
                                                                                  const _errs89 = errors;
                                                                                  if (typeof data36.phoneFollowUpRequired !== "boolean") {
                                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                    return false;
                                                                                  }
                                                                                  var valid9 = _errs89 === errors;
                                                                                } else {
                                                                                  var valid9 = true;
                                                                                }
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                      } else {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                        return false;
                                                                      }
                                                                    }
                                                                    var valid4 = _errs82 === errors;
                                                                  } else {
                                                                    var valid4 = true;
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                      return false;
                                    }
                                  }
                                  var valid3 = _errs24 === errors;
                                } else {
                                  var valid3 = true;
                                }
                                if (valid3) {
                                  if (data9.patient !== void 0) {
                                    let data40 = data9.patient;
                                    const _errs91 = errors;
                                    if (errors === _errs91) {
                                      if (data40 && typeof data40 == "object" && !Array.isArray(data40)) {
                                        let missing7;
                                        if (data40.name === void 0 && (missing7 = "name") || data40.email === void 0 && (missing7 = "email") || data40.phone === void 0 && (missing7 = "phone")) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/required", keyword: "required", params: { missingProperty: missing7 }, message: "must have required property '" + missing7 + "'" }];
                                          return false;
                                        } else {
                                          const _errs93 = errors;
                                          for (const key7 in data40) {
                                            if (!(key7 === "name" || key7 === "email" || key7 === "phone")) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key7 }, message: "must NOT have additional properties" }];
                                              return false;
                                              break;
                                            }
                                          }
                                          if (_errs93 === errors) {
                                            if (data40.name !== void 0) {
                                              let data41 = data40.name;
                                              const _errs94 = errors;
                                              if (errors === _errs94) {
                                                if (typeof data41 === "string") {
                                                  if (func4(data41) > 100) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/name", schemaPath: "#/properties/appointments/items/properties/patient/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                    return false;
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/name", schemaPath: "#/properties/appointments/items/properties/patient/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid10 = _errs94 === errors;
                                            } else {
                                              var valid10 = true;
                                            }
                                            if (valid10) {
                                              if (data40.email !== void 0) {
                                                let data42 = data40.email;
                                                const _errs96 = errors;
                                                if (errors === _errs96) {
                                                  if (typeof data42 === "string") {
                                                    if (func4(data42) > 254) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                      return false;
                                                    } else {
                                                      if (func4(data42) < 3) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/minLength", keyword: "minLength", params: { limit: 3 }, message: "must NOT have fewer than 3 characters" }];
                                                        return false;
                                                      } else {
                                                        if (!pattern7.test(data42)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/pattern", keyword: "pattern", params: { pattern: "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, message: 'must match pattern "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$"' }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid10 = _errs96 === errors;
                                              } else {
                                                var valid10 = true;
                                              }
                                              if (valid10) {
                                                if (data40.phone !== void 0) {
                                                  let data43 = data40.phone;
                                                  const _errs98 = errors;
                                                  if (errors === _errs98) {
                                                    if (typeof data43 === "string") {
                                                      if (func4(data43) > 30) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                        return false;
                                                      } else {
                                                        if (!pattern4.test(data43)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                          return false;
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid10 = _errs98 === errors;
                                                } else {
                                                  var valid10 = true;
                                                }
                                              }
                                            }
                                          }
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                        return false;
                                      }
                                    }
                                    var valid3 = _errs91 === errors;
                                  } else {
                                    var valid3 = true;
                                  }
                                  if (valid3) {
                                    if (data9.canManageConsultation !== void 0) {
                                      const _errs100 = errors;
                                      if (typeof data9.canManageConsultation !== "boolean") {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canManageConsultation", schemaPath: "#/properties/appointments/items/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                        return false;
                                      }
                                      var valid3 = _errs100 === errors;
                                    } else {
                                      var valid3 = true;
                                    }
                                    if (valid3) {
                                      if (data9.canConfirmBooking !== void 0) {
                                        const _errs102 = errors;
                                        if (typeof data9.canConfirmBooking !== "boolean") {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canConfirmBooking", schemaPath: "#/properties/appointments/items/properties/canConfirmBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                          return false;
                                        }
                                        var valid3 = _errs102 === errors;
                                      } else {
                                        var valid3 = true;
                                      }
                                      if (valid3) {
                                        if (data9.canRejectBooking !== void 0) {
                                          const _errs104 = errors;
                                          if (typeof data9.canRejectBooking !== "boolean") {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canRejectBooking", schemaPath: "#/properties/appointments/items/properties/canRejectBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                            return false;
                                          }
                                          var valid3 = _errs104 === errors;
                                        } else {
                                          var valid3 = true;
                                        }
                                        if (valid3) {
                                          if (data9.queueRank !== void 0) {
                                            let data47 = data9.queueRank;
                                            const _errs106 = errors;
                                            if (!(typeof data47 == "number" && (!(data47 % 1) && !isNaN(data47)) && isFinite(data47)) && data47 !== null) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                              return false;
                                            }
                                            if (errors === _errs106) {
                                              if (typeof data47 == "number" && isFinite(data47)) {
                                                if (data47 > 9007199254740991 || isNaN(data47)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                  return false;
                                                } else {
                                                  if (data47 < -9007199254740991 || isNaN(data47)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            var valid3 = _errs106 === errors;
                                          } else {
                                            var valid3 = true;
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          } else {
                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                            return false;
                          }
                        }
                        var valid2 = _errs21 === errors;
                        if (!valid2) {
                          break;
                        }
                      }
                    }
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/appointments", schemaPath: "#/properties/appointments/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                    return false;
                  }
                }
                var valid0 = _errs19 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.nextAfter !== void 0) {
                  let data48 = data.nextAfter;
                  const _errs109 = errors;
                  if (typeof data48 !== "string" && data48 !== null) {
                    validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                  if (errors === _errs109) {
                    if (typeof data48 === "string") {
                      if (func4(data48) > 128) {
                        validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/maxLength", keyword: "maxLength", params: { limit: 128 }, message: "must NOT have more than 128 characters" }];
                        return false;
                      } else {
                        if (!pattern9.test(data48)) {
                          validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                          return false;
                        }
                      }
                    }
                  }
                  var valid0 = _errs109 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.officeAppointments !== void 0) {
                    let data49 = data.officeAppointments;
                    const _errs112 = errors;
                    if (errors === _errs112) {
                      if (Array.isArray(data49)) {
                        if (data49.length > 50) {
                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments", schemaPath: "#/properties/officeAppointments/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
                          return false;
                        } else {
                          var valid11 = true;
                          const len2 = data49.length;
                          for (let i3 = 0; i3 < len2; i3++) {
                            let data50 = data49[i3];
                            const _errs114 = errors;
                            if (errors === _errs114) {
                              if (data50 && typeof data50 == "object" && !Array.isArray(data50)) {
                                let missing8;
                                if (data50.id === void 0 && (missing8 = "id") || data50.clinicId === void 0 && (missing8 = "clinicId") || data50.slotId === void 0 && (missing8 = "slotId") || data50.source === void 0 && (missing8 = "source") || data50.contact === void 0 && (missing8 = "contact") || data50.practitioner === void 0 && (missing8 = "practitioner") || data50.startsAt === void 0 && (missing8 = "startsAt") || data50.endsAt === void 0 && (missing8 = "endsAt") || data50.timezone === void 0 && (missing8 = "timezone") || data50.status === void 0 && (missing8 = "status") || data50.bookingConfirmedAt === void 0 && (missing8 = "bookingConfirmedAt") || data50.checkedInAt === void 0 && (missing8 = "checkedInAt") || data50.canManageConsultation === void 0 && (missing8 = "canManageConsultation")) {
                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3, schemaPath: "#/properties/officeAppointments/items/required", keyword: "required", params: { missingProperty: missing8 }, message: "must have required property '" + missing8 + "'" }];
                                  return false;
                                } else {
                                  const _errs116 = errors;
                                  for (const key8 in data50) {
                                    if (!func2.call(schema11.properties.officeAppointments.items.properties, key8)) {
                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3, schemaPath: "#/properties/officeAppointments/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key8 }, message: "must NOT have additional properties" }];
                                      return false;
                                      break;
                                    }
                                  }
                                  if (_errs116 === errors) {
                                    if (data50.id !== void 0) {
                                      let data51 = data50.id;
                                      const _errs117 = errors;
                                      if (errors === _errs117) {
                                        if (typeof data51 === "string") {
                                          if (!pattern1.test(data51)) {
                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/id", schemaPath: "#/properties/officeAppointments/items/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                            return false;
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/id", schemaPath: "#/properties/officeAppointments/items/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid12 = _errs117 === errors;
                                    } else {
                                      var valid12 = true;
                                    }
                                    if (valid12) {
                                      if (data50.clinicId !== void 0) {
                                        let data52 = data50.clinicId;
                                        const _errs119 = errors;
                                        if (!(typeof data52 == "number" && (!(data52 % 1) && !isNaN(data52)) && isFinite(data52))) {
                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                          return false;
                                        }
                                        if (errors === _errs119) {
                                          if (typeof data52 == "number" && isFinite(data52)) {
                                            if (data52 > 9007199254740991 || isNaN(data52)) {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                              return false;
                                            } else {
                                              if (data52 < 1 || isNaN(data52)) {
                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                        var valid12 = _errs119 === errors;
                                      } else {
                                        var valid12 = true;
                                      }
                                      if (valid12) {
                                        if (data50.slotId !== void 0) {
                                          let data53 = data50.slotId;
                                          const _errs121 = errors;
                                          if (errors === _errs121) {
                                            if (typeof data53 === "string") {
                                              if (!pattern1.test(data53)) {
                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/slotId", schemaPath: "#/properties/officeAppointments/items/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/slotId", schemaPath: "#/properties/officeAppointments/items/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid12 = _errs121 === errors;
                                        } else {
                                          var valid12 = true;
                                        }
                                        if (valid12) {
                                          if (data50.source !== void 0) {
                                            let data54 = data50.source;
                                            const _errs123 = errors;
                                            if (typeof data54 !== "string") {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/source", schemaPath: "#/properties/officeAppointments/items/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                            if (!(data54 === "office" || data54 === "walk_in")) {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/source", schemaPath: "#/properties/officeAppointments/items/properties/source/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.source.enum }, message: "must be equal to one of the allowed values" }];
                                              return false;
                                            }
                                            var valid12 = _errs123 === errors;
                                          } else {
                                            var valid12 = true;
                                          }
                                          if (valid12) {
                                            if (data50.contact !== void 0) {
                                              let data55 = data50.contact;
                                              const _errs125 = errors;
                                              if (errors === _errs125) {
                                                if (data55 && typeof data55 == "object" && !Array.isArray(data55)) {
                                                  let missing9;
                                                  if (data55.name === void 0 && (missing9 = "name") || data55.phone === void 0 && (missing9 = "phone")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/required", keyword: "required", params: { missingProperty: missing9 }, message: "must have required property '" + missing9 + "'" }];
                                                    return false;
                                                  } else {
                                                    const _errs127 = errors;
                                                    for (const key9 in data55) {
                                                      if (!(key9 === "name" || key9 === "phone")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key9 }, message: "must NOT have additional properties" }];
                                                        return false;
                                                        break;
                                                      }
                                                    }
                                                    if (_errs127 === errors) {
                                                      if (data55.name !== void 0) {
                                                        let data56 = data55.name;
                                                        const _errs128 = errors;
                                                        if (errors === _errs128) {
                                                          if (typeof data56 === "string") {
                                                            if (func4(data56) > 100) {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                              return false;
                                                            } else {
                                                              if (func4(data56) < 1) {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                return false;
                                                              } else {
                                                                if (!pattern12.test(data56)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/pattern", keyword: "pattern", params: { pattern: "\\S" }, message: 'must match pattern "\\S"' }];
                                                                  return false;
                                                                }
                                                              }
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid13 = _errs128 === errors;
                                                      } else {
                                                        var valid13 = true;
                                                      }
                                                      if (valid13) {
                                                        if (data55.phone !== void 0) {
                                                          let data57 = data55.phone;
                                                          const _errs130 = errors;
                                                          if (errors === _errs130) {
                                                            if (typeof data57 === "string") {
                                                              if (func4(data57) > 16) {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/maxLength", keyword: "maxLength", params: { limit: 16 }, message: "must NOT have more than 16 characters" }];
                                                                return false;
                                                              } else {
                                                                if (func4(data57) < 8) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                                                  return false;
                                                                } else {
                                                                  if (!pattern13.test(data57)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/pattern", keyword: "pattern", params: { pattern: "^\\+[1-9][0-9]{6,14}$" }, message: 'must match pattern "^\\+[1-9][0-9]{6,14}$"' }];
                                                                    return false;
                                                                  }
                                                                }
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid13 = _errs130 === errors;
                                                        } else {
                                                          var valid13 = true;
                                                        }
                                                      }
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                  return false;
                                                }
                                              }
                                              var valid12 = _errs125 === errors;
                                            } else {
                                              var valid12 = true;
                                            }
                                            if (valid12) {
                                              if (data50.practitioner !== void 0) {
                                                let data58 = data50.practitioner;
                                                const _errs132 = errors;
                                                if (errors === _errs132) {
                                                  if (data58 && typeof data58 == "object" && !Array.isArray(data58)) {
                                                    let missing10;
                                                    if (data58.publicName === void 0 && (missing10 = "publicName") || data58.publicNameAr === void 0 && (missing10 = "publicNameAr")) {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/required", keyword: "required", params: { missingProperty: missing10 }, message: "must have required property '" + missing10 + "'" }];
                                                      return false;
                                                    } else {
                                                      const _errs134 = errors;
                                                      for (const key10 in data58) {
                                                        if (!(key10 === "publicName" || key10 === "publicNameAr")) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key10 }, message: "must NOT have additional properties" }];
                                                          return false;
                                                          break;
                                                        }
                                                      }
                                                      if (_errs134 === errors) {
                                                        if (data58.publicName !== void 0) {
                                                          let data59 = data58.publicName;
                                                          const _errs135 = errors;
                                                          if (errors === _errs135) {
                                                            if (typeof data59 === "string") {
                                                              if (func4(data59) > 100) {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                return false;
                                                              } else {
                                                                if (func4(data59) < 2) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                  return false;
                                                                }
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid14 = _errs135 === errors;
                                                        } else {
                                                          var valid14 = true;
                                                        }
                                                        if (valid14) {
                                                          if (data58.publicNameAr !== void 0) {
                                                            let data60 = data58.publicNameAr;
                                                            const _errs137 = errors;
                                                            if (errors === _errs137) {
                                                              if (typeof data60 === "string") {
                                                                if (func4(data60) > 100) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicNameAr", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                  return false;
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicNameAr", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid14 = _errs137 === errors;
                                                          } else {
                                                            var valid14 = true;
                                                          }
                                                        }
                                                      }
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                    return false;
                                                  }
                                                }
                                                var valid12 = _errs132 === errors;
                                              } else {
                                                var valid12 = true;
                                              }
                                              if (valid12) {
                                                if (data50.startsAt !== void 0) {
                                                  let data61 = data50.startsAt;
                                                  const _errs139 = errors;
                                                  if (!(typeof data61 == "number" && (!(data61 % 1) && !isNaN(data61)) && isFinite(data61))) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                    return false;
                                                  }
                                                  if (errors === _errs139) {
                                                    if (typeof data61 == "number" && isFinite(data61)) {
                                                      if (data61 > 9007199254740991 || isNaN(data61)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                        return false;
                                                      } else {
                                                        if (data61 < 1 || isNaN(data61)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  }
                                                  var valid12 = _errs139 === errors;
                                                } else {
                                                  var valid12 = true;
                                                }
                                                if (valid12) {
                                                  if (data50.endsAt !== void 0) {
                                                    let data62 = data50.endsAt;
                                                    const _errs141 = errors;
                                                    if (!(typeof data62 == "number" && (!(data62 % 1) && !isNaN(data62)) && isFinite(data62))) {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                      return false;
                                                    }
                                                    if (errors === _errs141) {
                                                      if (typeof data62 == "number" && isFinite(data62)) {
                                                        if (data62 > 9007199254740991 || isNaN(data62)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                          return false;
                                                        } else {
                                                          if (data62 < 1 || isNaN(data62)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    }
                                                    var valid12 = _errs141 === errors;
                                                  } else {
                                                    var valid12 = true;
                                                  }
                                                  if (valid12) {
                                                    if (data50.timezone !== void 0) {
                                                      let data63 = data50.timezone;
                                                      const _errs143 = errors;
                                                      if (errors === _errs143) {
                                                        if (typeof data63 === "string") {
                                                          if (func4(data63) > 64) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/timezone", schemaPath: "#/properties/officeAppointments/items/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                                                            return false;
                                                          }
                                                        } else {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/timezone", schemaPath: "#/properties/officeAppointments/items/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid12 = _errs143 === errors;
                                                    } else {
                                                      var valid12 = true;
                                                    }
                                                    if (valid12) {
                                                      if (data50.status !== void 0) {
                                                        let data64 = data50.status;
                                                        const _errs145 = errors;
                                                        if (typeof data64 !== "string") {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/status", schemaPath: "#/properties/officeAppointments/items/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                        if (!(data64 === "scheduled" || data64 === "checked_in" || data64 === "in_consultation" || data64 === "completed" || data64 === "cancelled" || data64 === "no_show")) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/status", schemaPath: "#/properties/officeAppointments/items/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                                          return false;
                                                        }
                                                        var valid12 = _errs145 === errors;
                                                      } else {
                                                        var valid12 = true;
                                                      }
                                                      if (valid12) {
                                                        if (data50.bookingConfirmedAt !== void 0) {
                                                          let data65 = data50.bookingConfirmedAt;
                                                          const _errs147 = errors;
                                                          if (!(typeof data65 == "number" && (!(data65 % 1) && !isNaN(data65)) && isFinite(data65)) && data65 !== null) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                            return false;
                                                          }
                                                          if (errors === _errs147) {
                                                            if (typeof data65 == "number" && isFinite(data65)) {
                                                              if (data65 > 9007199254740991 || isNaN(data65)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                return false;
                                                              } else {
                                                                if (data65 < 1 || isNaN(data65)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                  return false;
                                                                }
                                                              }
                                                            }
                                                          }
                                                          var valid12 = _errs147 === errors;
                                                        } else {
                                                          var valid12 = true;
                                                        }
                                                        if (valid12) {
                                                          if (data50.checkedInAt !== void 0) {
                                                            let data66 = data50.checkedInAt;
                                                            const _errs150 = errors;
                                                            if (!(typeof data66 == "number" && (!(data66 % 1) && !isNaN(data66)) && isFinite(data66)) && data66 !== null) {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                              return false;
                                                            }
                                                            if (errors === _errs150) {
                                                              if (typeof data66 == "number" && isFinite(data66)) {
                                                                if (data66 > 9007199254740991 || isNaN(data66)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                  return false;
                                                                } else {
                                                                  if (data66 < 1 || isNaN(data66)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                    return false;
                                                                  }
                                                                }
                                                              }
                                                            }
                                                            var valid12 = _errs150 === errors;
                                                          } else {
                                                            var valid12 = true;
                                                          }
                                                          if (valid12) {
                                                            if (data50.queueRank !== void 0) {
                                                              let data67 = data50.queueRank;
                                                              const _errs153 = errors;
                                                              if (!(typeof data67 == "number" && (!(data67 % 1) && !isNaN(data67)) && isFinite(data67)) && data67 !== null) {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                return false;
                                                              }
                                                              if (errors === _errs153) {
                                                                if (typeof data67 == "number" && isFinite(data67)) {
                                                                  if (data67 > 9007199254740991 || isNaN(data67)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                    return false;
                                                                  } else {
                                                                    if (data67 < -9007199254740991 || isNaN(data67)) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                              var valid12 = _errs153 === errors;
                                                            } else {
                                                              var valid12 = true;
                                                            }
                                                            if (valid12) {
                                                              if (data50.canManageConsultation !== void 0) {
                                                                const _errs156 = errors;
                                                                if (typeof data50.canManageConsultation !== "boolean") {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/canManageConsultation", schemaPath: "#/properties/officeAppointments/items/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                  return false;
                                                                }
                                                                var valid12 = _errs156 === errors;
                                                              } else {
                                                                var valid12 = true;
                                                              }
                                                              if (valid12) {
                                                                if (data50.cancellation !== void 0) {
                                                                  let data69 = data50.cancellation;
                                                                  const _errs158 = errors;
                                                                  if (errors === _errs158) {
                                                                    if (data69 && typeof data69 == "object" && !Array.isArray(data69)) {
                                                                      let missing11;
                                                                      if (data69.reason === void 0 && (missing11 = "reason") || data69.at === void 0 && (missing11 = "at") || data69.phoneFollowUpRequired === void 0 && (missing11 = "phoneFollowUpRequired")) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/required", keyword: "required", params: { missingProperty: missing11 }, message: "must have required property '" + missing11 + "'" }];
                                                                        return false;
                                                                      } else {
                                                                        const _errs160 = errors;
                                                                        for (const key11 in data69) {
                                                                          if (!(key11 === "reason" || key11 === "at" || key11 === "phoneFollowUpRequired")) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key11 }, message: "must NOT have additional properties" }];
                                                                            return false;
                                                                            break;
                                                                          }
                                                                        }
                                                                        if (_errs160 === errors) {
                                                                          if (data69.reason !== void 0) {
                                                                            let data70 = data69.reason;
                                                                            const _errs161 = errors;
                                                                            if (typeof data70 !== "string") {
                                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/reason", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                              return false;
                                                                            }
                                                                            if (!(data70 === "clinic_rejected" || data70 === "slot_reassigned")) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/reason", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                                              return false;
                                                                            }
                                                                            var valid15 = _errs161 === errors;
                                                                          } else {
                                                                            var valid15 = true;
                                                                          }
                                                                          if (valid15) {
                                                                            if (data69.at !== void 0) {
                                                                              let data71 = data69.at;
                                                                              const _errs163 = errors;
                                                                              if (!(typeof data71 == "number" && (!(data71 % 1) && !isNaN(data71)) && isFinite(data71))) {
                                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                                return false;
                                                                              }
                                                                              if (errors === _errs163) {
                                                                                if (typeof data71 == "number" && isFinite(data71)) {
                                                                                  if (data71 > 9007199254740991 || isNaN(data71)) {
                                                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                                    return false;
                                                                                  } else {
                                                                                    if (data71 < 1 || isNaN(data71)) {
                                                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                                      return false;
                                                                                    }
                                                                                  }
                                                                                }
                                                                              }
                                                                              var valid15 = _errs163 === errors;
                                                                            } else {
                                                                              var valid15 = true;
                                                                            }
                                                                            if (valid15) {
                                                                              if (data69.phoneFollowUpRequired !== void 0) {
                                                                                const _errs165 = errors;
                                                                                if (typeof data69.phoneFollowUpRequired !== "boolean") {
                                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                  return false;
                                                                                }
                                                                                var valid15 = _errs165 === errors;
                                                                              } else {
                                                                                var valid15 = true;
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                    } else {
                                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                  var valid12 = _errs158 === errors;
                                                                } else {
                                                                  var valid12 = true;
                                                                }
                                                              }
                                                            }
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3, schemaPath: "#/properties/officeAppointments/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                return false;
                              }
                            }
                            var valid11 = _errs114 === errors;
                            if (!valid11) {
                              break;
                            }
                          }
                        }
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments", schemaPath: "#/properties/officeAppointments/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                        return false;
                      }
                    }
                    var valid0 = _errs112 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.queuePolicy !== void 0) {
                      let data73 = data.queuePolicy;
                      const _errs167 = errors;
                      if (typeof data73 !== "string") {
                        validate10.errors = [{ instancePath: instancePath + "/queuePolicy", schemaPath: "#/properties/queuePolicy/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                      }
                      if (!(data73 === "arrival" || data73 === "managed")) {
                        validate10.errors = [{ instancePath: instancePath + "/queuePolicy", schemaPath: "#/properties/queuePolicy/enum", keyword: "enum", params: { allowedValues: schema11.properties.queuePolicy.enum }, message: "must be equal to one of the allowed values" }];
                        return false;
                      }
                      var valid0 = _errs167 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.queueRevision !== void 0) {
                        let data74 = data.queueRevision;
                        const _errs169 = errors;
                        if (!(typeof data74 == "number" && (!(data74 % 1) && !isNaN(data74)) && isFinite(data74))) {
                          validate10.errors = [{ instancePath: instancePath + "/queueRevision", schemaPath: "#/properties/queueRevision/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                          return false;
                        }
                        if (errors === _errs169) {
                          if (typeof data74 == "number" && isFinite(data74)) {
                            if (data74 > 9007199254740990 || isNaN(data74)) {
                              validate10.errors = [{ instancePath: instancePath + "/queueRevision", schemaPath: "#/properties/queueRevision/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740990 }, message: "must be <= 9007199254740990" }];
                              return false;
                            } else {
                              if (data74 < 0 || isNaN(data74)) {
                                validate10.errors = [{ instancePath: instancePath + "/queueRevision", schemaPath: "#/properties/queueRevision/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                                return false;
                              }
                            }
                          }
                        }
                        var valid0 = _errs169 === errors;
                      } else {
                        var valid0 = true;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    } else {
      validate10.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
      return false;
    }
  }
  validate10.errors = vErrors;
  return errors === 0;
}
export {
  staff_clinic_queue_default as default,
  validate
};
