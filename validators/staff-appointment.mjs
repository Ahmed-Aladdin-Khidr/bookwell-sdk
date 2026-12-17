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

// staff-appointment.mjs
var validate = validate10;
var staff_appointment_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["appointment", "patient"], "properties": { "appointment": { "type": "object", "additionalProperties": false, "required": ["id", "slotId", "clinic", "practitioner", "startsAt", "endsAt", "kind", "status", "practitionerAvailable"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinic": { "type": "object", "additionalProperties": false, "description": "Deliberate public contact/location snapshot at booking, never the private workspace/account profile.", "required": ["clinicId", "slug", "name", "nameAr", "location", "locationAr", "publicPhone", "publicEmail", "timezone"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "pattern": "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "additionalPublicPhones": { "type": "array", "maxItems": 4, "uniqueItems": true, "description": "Optional additional owner-published clinic numbers. The legacy publicPhone stays the primary number; absent means unchanged on older profile writes.", "items": { "type": "string", "minLength": 1, "maxLength": 30, "pattern": "^(?=.*[0-9])[0-9+() .-]+$" } }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, "timezone": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "status": { "type": "string", "description": "Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged.", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "arrivalRequestedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First patient arrival request; optional for pre-arrival API compatibility." }, "checkedInAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First staff-confirmed physical arrival; optional for pre-arrival API compatibility." }, "practitionerAvailable": { "type": "boolean", "description": "Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared." }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First clinic booking confirmation, distinct from physical arrival. Missing/null means reserved without recorded clinic confirmation." }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } } }, "patient": { "type": "object", "additionalProperties": false, "required": ["name", "email", "phone"], "properties": { "name": { "type": "string", "maxLength": 100 }, "email": { "type": "string", "minLength": 3, "maxLength": 254, "pattern": "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, "phone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" } } }, "canManageConsultation": { "type": "boolean", "description": "Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions." }, "canConfirmBooking": { "type": "boolean", "description": "Current owner/office-assistant capability hint; server rechecks all writes." }, "canRejectBooking": { "type": "boolean" }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true } } };
var func2 = Object.prototype.hasOwnProperty;
var func4 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
var pattern3 = new RegExp("^[0-9+() .-]*$", "u");
var pattern4 = new RegExp("^(?=.*[0-9])[0-9+() .-]+$", "u");
var pattern5 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
var pattern6 = new RegExp("^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.appointment === void 0 && (missing0 = "appointment") || data.patient === void 0 && (missing0 = "patient")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "appointment" || key0 === "patient" || key0 === "canManageConsultation" || key0 === "canConfirmBooking" || key0 === "canRejectBooking" || key0 === "queueRank")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.appointment !== void 0) {
            let data0 = data.appointment;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (data0 && typeof data0 == "object" && !Array.isArray(data0)) {
                let missing1;
                if (data0.id === void 0 && (missing1 = "id") || data0.slotId === void 0 && (missing1 = "slotId") || data0.clinic === void 0 && (missing1 = "clinic") || data0.practitioner === void 0 && (missing1 = "practitioner") || data0.startsAt === void 0 && (missing1 = "startsAt") || data0.endsAt === void 0 && (missing1 = "endsAt") || data0.kind === void 0 && (missing1 = "kind") || data0.status === void 0 && (missing1 = "status") || data0.practitionerAvailable === void 0 && (missing1 = "practitionerAvailable")) {
                  validate10.errors = [{ instancePath: instancePath + "/appointment", schemaPath: "#/properties/appointment/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                  return false;
                } else {
                  const _errs4 = errors;
                  for (const key1 in data0) {
                    if (!func2.call(schema11.properties.appointment.properties, key1)) {
                      validate10.errors = [{ instancePath: instancePath + "/appointment", schemaPath: "#/properties/appointment/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                      return false;
                      break;
                    }
                  }
                  if (_errs4 === errors) {
                    if (data0.id !== void 0) {
                      let data1 = data0.id;
                      const _errs5 = errors;
                      if (errors === _errs5) {
                        if (typeof data1 === "string") {
                          if (!pattern0.test(data1)) {
                            validate10.errors = [{ instancePath: instancePath + "/appointment/id", schemaPath: "#/properties/appointment/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                            return false;
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/appointment/id", schemaPath: "#/properties/appointment/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                          return false;
                        }
                      }
                      var valid1 = _errs5 === errors;
                    } else {
                      var valid1 = true;
                    }
                    if (valid1) {
                      if (data0.slotId !== void 0) {
                        let data2 = data0.slotId;
                        const _errs7 = errors;
                        if (errors === _errs7) {
                          if (typeof data2 === "string") {
                            if (!pattern0.test(data2)) {
                              validate10.errors = [{ instancePath: instancePath + "/appointment/slotId", schemaPath: "#/properties/appointment/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                              return false;
                            }
                          } else {
                            validate10.errors = [{ instancePath: instancePath + "/appointment/slotId", schemaPath: "#/properties/appointment/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                          }
                        }
                        var valid1 = _errs7 === errors;
                      } else {
                        var valid1 = true;
                      }
                      if (valid1) {
                        if (data0.clinic !== void 0) {
                          let data3 = data0.clinic;
                          const _errs9 = errors;
                          if (errors === _errs9) {
                            if (data3 && typeof data3 == "object" && !Array.isArray(data3)) {
                              let missing2;
                              if (data3.clinicId === void 0 && (missing2 = "clinicId") || data3.slug === void 0 && (missing2 = "slug") || data3.name === void 0 && (missing2 = "name") || data3.nameAr === void 0 && (missing2 = "nameAr") || data3.location === void 0 && (missing2 = "location") || data3.locationAr === void 0 && (missing2 = "locationAr") || data3.publicPhone === void 0 && (missing2 = "publicPhone") || data3.publicEmail === void 0 && (missing2 = "publicEmail") || data3.timezone === void 0 && (missing2 = "timezone")) {
                                validate10.errors = [{ instancePath: instancePath + "/appointment/clinic", schemaPath: "#/properties/appointment/properties/clinic/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                return false;
                              } else {
                                const _errs11 = errors;
                                for (const key2 in data3) {
                                  if (!func2.call(schema11.properties.appointment.properties.clinic.properties, key2)) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointment/clinic", schemaPath: "#/properties/appointment/properties/clinic/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                    return false;
                                    break;
                                  }
                                }
                                if (_errs11 === errors) {
                                  if (data3.clinicId !== void 0) {
                                    let data4 = data3.clinicId;
                                    const _errs12 = errors;
                                    if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointment/properties/clinic/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                      return false;
                                    }
                                    if (errors === _errs12) {
                                      if (typeof data4 == "number" && isFinite(data4)) {
                                        if (data4 > 9007199254740991 || isNaN(data4)) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointment/properties/clinic/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                          return false;
                                        } else {
                                          if (data4 < 1 || isNaN(data4)) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointment/properties/clinic/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                            return false;
                                          }
                                        }
                                      }
                                    }
                                    var valid2 = _errs12 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data3.slug !== void 0) {
                                      let data5 = data3.slug;
                                      const _errs14 = errors;
                                      if (errors === _errs14) {
                                        if (typeof data5 === "string") {
                                          if (!pattern2.test(data5)) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/slug", schemaPath: "#/properties/appointment/properties/clinic/properties/slug/pattern", keyword: "pattern", params: { pattern: "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, message: 'must match pattern "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"' }];
                                            return false;
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/slug", schemaPath: "#/properties/appointment/properties/clinic/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid2 = _errs14 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data3.name !== void 0) {
                                        let data6 = data3.name;
                                        const _errs16 = errors;
                                        if (errors === _errs16) {
                                          if (typeof data6 === "string") {
                                            if (func4(data6) > 100) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/name", schemaPath: "#/properties/appointment/properties/clinic/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                              return false;
                                            } else {
                                              if (func4(data6) < 2) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/name", schemaPath: "#/properties/appointment/properties/clinic/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                return false;
                                              }
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/name", schemaPath: "#/properties/appointment/properties/clinic/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid2 = _errs16 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                      if (valid2) {
                                        if (data3.nameAr !== void 0) {
                                          let data7 = data3.nameAr;
                                          const _errs18 = errors;
                                          if (errors === _errs18) {
                                            if (typeof data7 === "string") {
                                              if (func4(data7) > 100) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointment/properties/clinic/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointment/properties/clinic/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid2 = _errs18 === errors;
                                        } else {
                                          var valid2 = true;
                                        }
                                        if (valid2) {
                                          if (data3.location !== void 0) {
                                            let data8 = data3.location;
                                            const _errs20 = errors;
                                            if (errors === _errs20) {
                                              if (typeof data8 === "string") {
                                                if (func4(data8) > 160) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/location", schemaPath: "#/properties/appointment/properties/clinic/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                  return false;
                                                } else {
                                                  if (func4(data8) < 2) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/location", schemaPath: "#/properties/appointment/properties/clinic/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                    return false;
                                                  }
                                                }
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/location", schemaPath: "#/properties/appointment/properties/clinic/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                            }
                                            var valid2 = _errs20 === errors;
                                          } else {
                                            var valid2 = true;
                                          }
                                          if (valid2) {
                                            if (data3.locationAr !== void 0) {
                                              let data9 = data3.locationAr;
                                              const _errs22 = errors;
                                              if (errors === _errs22) {
                                                if (typeof data9 === "string") {
                                                  if (func4(data9) > 160) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointment/properties/clinic/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                    return false;
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointment/properties/clinic/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid2 = _errs22 === errors;
                                            } else {
                                              var valid2 = true;
                                            }
                                            if (valid2) {
                                              if (data3.publicPhone !== void 0) {
                                                let data10 = data3.publicPhone;
                                                const _errs24 = errors;
                                                if (errors === _errs24) {
                                                  if (typeof data10 === "string") {
                                                    if (func4(data10) > 30) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointment/properties/clinic/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                      return false;
                                                    } else {
                                                      if (!pattern3.test(data10)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointment/properties/clinic/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                        return false;
                                                      }
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointment/properties/clinic/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid2 = _errs24 === errors;
                                              } else {
                                                var valid2 = true;
                                              }
                                              if (valid2) {
                                                if (data3.additionalPublicPhones !== void 0) {
                                                  let data11 = data3.additionalPublicPhones;
                                                  const _errs26 = errors;
                                                  if (errors === _errs26) {
                                                    if (Array.isArray(data11)) {
                                                      if (data11.length > 4) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointment/properties/clinic/properties/additionalPublicPhones/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                                        return false;
                                                      } else {
                                                        var valid3 = true;
                                                        const len0 = data11.length;
                                                        for (let i0 = 0; i0 < len0; i0++) {
                                                          let data12 = data11[i0];
                                                          const _errs28 = errors;
                                                          if (errors === _errs28) {
                                                            if (typeof data12 === "string") {
                                                              if (func4(data12) > 30) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/additionalPublicPhones/" + i0, schemaPath: "#/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                                return false;
                                                              } else {
                                                                if (func4(data12) < 1) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/additionalPublicPhones/" + i0, schemaPath: "#/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                  return false;
                                                                } else {
                                                                  if (!pattern4.test(data12)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/additionalPublicPhones/" + i0, schemaPath: "#/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/pattern", keyword: "pattern", params: { pattern: "^(?=.*[0-9])[0-9+() .-]+$" }, message: 'must match pattern "^(?=.*[0-9])[0-9+() .-]+$"' }];
                                                                    return false;
                                                                  }
                                                                }
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/additionalPublicPhones/" + i0, schemaPath: "#/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid3 = _errs28 === errors;
                                                          if (!valid3) {
                                                            break;
                                                          }
                                                        }
                                                        if (valid3) {
                                                          let i1 = data11.length;
                                                          let j0;
                                                          if (i1 > 1) {
                                                            const indices0 = {};
                                                            for (; i1--; ) {
                                                              let item0 = data11[i1];
                                                              if (typeof item0 !== "string") {
                                                                continue;
                                                              }
                                                              if (typeof indices0[item0] == "number") {
                                                                j0 = indices0[item0];
                                                                validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointment/properties/clinic/properties/additionalPublicPhones/uniqueItems", keyword: "uniqueItems", params: { i: i1, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)" }];
                                                                return false;
                                                                break;
                                                              }
                                                              indices0[item0] = i1;
                                                            }
                                                          }
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointment/properties/clinic/properties/additionalPublicPhones/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid2 = _errs26 === errors;
                                                } else {
                                                  var valid2 = true;
                                                }
                                                if (valid2) {
                                                  if (data3.publicEmail !== void 0) {
                                                    let data13 = data3.publicEmail;
                                                    const _errs30 = errors;
                                                    if (errors === _errs30) {
                                                      if (typeof data13 === "string") {
                                                        if (func4(data13) > 254) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointment/properties/clinic/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                          return false;
                                                        } else {
                                                          if (!pattern5.test(data13)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointment/properties/clinic/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                            return false;
                                                          }
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointment/properties/clinic/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid2 = _errs30 === errors;
                                                  } else {
                                                    var valid2 = true;
                                                  }
                                                  if (valid2) {
                                                    if (data3.timezone !== void 0) {
                                                      let data14 = data3.timezone;
                                                      const _errs32 = errors;
                                                      if (errors === _errs32) {
                                                        if (typeof data14 === "string") {
                                                          if (func4(data14) > 100) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/timezone", schemaPath: "#/properties/appointment/properties/clinic/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                            return false;
                                                          } else {
                                                            if (func4(data14) < 1) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/timezone", schemaPath: "#/properties/appointment/properties/clinic/properties/timezone/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                              return false;
                                                            }
                                                          }
                                                        } else {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/timezone", schemaPath: "#/properties/appointment/properties/clinic/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid2 = _errs32 === errors;
                                                    } else {
                                                      var valid2 = true;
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
                              validate10.errors = [{ instancePath: instancePath + "/appointment/clinic", schemaPath: "#/properties/appointment/properties/clinic/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                              return false;
                            }
                          }
                          var valid1 = _errs9 === errors;
                        } else {
                          var valid1 = true;
                        }
                        if (valid1) {
                          if (data0.practitioner !== void 0) {
                            let data15 = data0.practitioner;
                            const _errs34 = errors;
                            if (errors === _errs34) {
                              if (data15 && typeof data15 == "object" && !Array.isArray(data15)) {
                                let missing3;
                                if (data15.publicName === void 0 && (missing3 = "publicName") || data15.publicNameAr === void 0 && (missing3 = "publicNameAr")) {
                                  validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner", schemaPath: "#/properties/appointment/properties/practitioner/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                  return false;
                                } else {
                                  const _errs36 = errors;
                                  for (const key3 in data15) {
                                    if (!(key3 === "publicName" || key3 === "publicNameAr")) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner", schemaPath: "#/properties/appointment/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                      return false;
                                      break;
                                    }
                                  }
                                  if (_errs36 === errors) {
                                    if (data15.publicName !== void 0) {
                                      let data16 = data15.publicName;
                                      const _errs37 = errors;
                                      if (errors === _errs37) {
                                        if (typeof data16 === "string") {
                                          if (func4(data16) > 100) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                            return false;
                                          } else {
                                            if (func4(data16) < 2) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                              return false;
                                            }
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid5 = _errs37 === errors;
                                    } else {
                                      var valid5 = true;
                                    }
                                    if (valid5) {
                                      if (data15.publicNameAr !== void 0) {
                                        let data17 = data15.publicNameAr;
                                        const _errs39 = errors;
                                        if (errors === _errs39) {
                                          if (typeof data17 === "string") {
                                            if (func4(data17) > 100) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                              return false;
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid5 = _errs39 === errors;
                                      } else {
                                        var valid5 = true;
                                      }
                                    }
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner", schemaPath: "#/properties/appointment/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                return false;
                              }
                            }
                            var valid1 = _errs34 === errors;
                          } else {
                            var valid1 = true;
                          }
                          if (valid1) {
                            if (data0.startsAt !== void 0) {
                              let data18 = data0.startsAt;
                              const _errs41 = errors;
                              if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18))) {
                                validate10.errors = [{ instancePath: instancePath + "/appointment/startsAt", schemaPath: "#/properties/appointment/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (errors === _errs41) {
                                if (typeof data18 == "number" && isFinite(data18)) {
                                  if (data18 > 9007199254740991 || isNaN(data18)) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointment/startsAt", schemaPath: "#/properties/appointment/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                    return false;
                                  } else {
                                    if (data18 < 1 || isNaN(data18)) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/startsAt", schemaPath: "#/properties/appointment/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                      return false;
                                    }
                                  }
                                }
                              }
                              var valid1 = _errs41 === errors;
                            } else {
                              var valid1 = true;
                            }
                            if (valid1) {
                              if (data0.endsAt !== void 0) {
                                let data19 = data0.endsAt;
                                const _errs43 = errors;
                                if (!(typeof data19 == "number" && (!(data19 % 1) && !isNaN(data19)) && isFinite(data19))) {
                                  validate10.errors = [{ instancePath: instancePath + "/appointment/endsAt", schemaPath: "#/properties/appointment/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                  return false;
                                }
                                if (errors === _errs43) {
                                  if (typeof data19 == "number" && isFinite(data19)) {
                                    if (data19 > 9007199254740991 || isNaN(data19)) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/endsAt", schemaPath: "#/properties/appointment/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                      return false;
                                    } else {
                                      if (data19 < 1 || isNaN(data19)) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointment/endsAt", schemaPath: "#/properties/appointment/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                        return false;
                                      }
                                    }
                                  }
                                }
                                var valid1 = _errs43 === errors;
                              } else {
                                var valid1 = true;
                              }
                              if (valid1) {
                                if (data0.kind !== void 0) {
                                  let data20 = data0.kind;
                                  const _errs45 = errors;
                                  if (typeof data20 !== "string") {
                                    validate10.errors = [{ instancePath: instancePath + "/appointment/kind", schemaPath: "#/properties/appointment/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                  if (!(data20 === "clinic" || data20 === "video")) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointment/kind", schemaPath: "#/properties/appointment/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointment.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                    return false;
                                  }
                                  var valid1 = _errs45 === errors;
                                } else {
                                  var valid1 = true;
                                }
                                if (valid1) {
                                  if (data0.status !== void 0) {
                                    let data21 = data0.status;
                                    const _errs47 = errors;
                                    if (typeof data21 !== "string") {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/status", schemaPath: "#/properties/appointment/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                    if (!(data21 === "scheduled" || data21 === "checked_in" || data21 === "in_consultation" || data21 === "completed" || data21 === "cancelled" || data21 === "no_show")) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/status", schemaPath: "#/properties/appointment/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointment.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                      return false;
                                    }
                                    var valid1 = _errs47 === errors;
                                  } else {
                                    var valid1 = true;
                                  }
                                  if (valid1) {
                                    if (data0.arrivalRequestedAt !== void 0) {
                                      let data22 = data0.arrivalRequestedAt;
                                      const _errs49 = errors;
                                      if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22)) && data22 !== null) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointment/properties/arrivalRequestedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                        return false;
                                      }
                                      if (errors === _errs49) {
                                        if (typeof data22 == "number" && isFinite(data22)) {
                                          if (data22 > 9007199254740991 || isNaN(data22)) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointment/properties/arrivalRequestedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                            return false;
                                          } else {
                                            if (data22 < 1 || isNaN(data22)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointment/properties/arrivalRequestedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                              return false;
                                            }
                                          }
                                        }
                                      }
                                      var valid1 = _errs49 === errors;
                                    } else {
                                      var valid1 = true;
                                    }
                                    if (valid1) {
                                      if (data0.checkedInAt !== void 0) {
                                        let data23 = data0.checkedInAt;
                                        const _errs52 = errors;
                                        if (!(typeof data23 == "number" && (!(data23 % 1) && !isNaN(data23)) && isFinite(data23)) && data23 !== null) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointment/checkedInAt", schemaPath: "#/properties/appointment/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                          return false;
                                        }
                                        if (errors === _errs52) {
                                          if (typeof data23 == "number" && isFinite(data23)) {
                                            if (data23 > 9007199254740991 || isNaN(data23)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/checkedInAt", schemaPath: "#/properties/appointment/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                              return false;
                                            } else {
                                              if (data23 < 1 || isNaN(data23)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointment/checkedInAt", schemaPath: "#/properties/appointment/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                        var valid1 = _errs52 === errors;
                                      } else {
                                        var valid1 = true;
                                      }
                                      if (valid1) {
                                        if (data0.practitionerAvailable !== void 0) {
                                          const _errs55 = errors;
                                          if (typeof data0.practitionerAvailable !== "boolean") {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/practitionerAvailable", schemaPath: "#/properties/appointment/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                            return false;
                                          }
                                          var valid1 = _errs55 === errors;
                                        } else {
                                          var valid1 = true;
                                        }
                                        if (valid1) {
                                          if (data0.bookingConfirmedAt !== void 0) {
                                            let data25 = data0.bookingConfirmedAt;
                                            const _errs57 = errors;
                                            if (!(typeof data25 == "number" && (!(data25 % 1) && !isNaN(data25)) && isFinite(data25)) && data25 !== null) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointment/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                              return false;
                                            }
                                            if (errors === _errs57) {
                                              if (typeof data25 == "number" && isFinite(data25)) {
                                                if (data25 > 9007199254740991 || isNaN(data25)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointment/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                  return false;
                                                } else {
                                                  if (data25 < 1 || isNaN(data25)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointment/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            var valid1 = _errs57 === errors;
                                          } else {
                                            var valid1 = true;
                                          }
                                          if (valid1) {
                                            if (data0.cancellation !== void 0) {
                                              let data26 = data0.cancellation;
                                              const _errs60 = errors;
                                              if (errors === _errs60) {
                                                if (data26 && typeof data26 == "object" && !Array.isArray(data26)) {
                                                  let missing4;
                                                  if (data26.reason === void 0 && (missing4 = "reason") || data26.at === void 0 && (missing4 = "at") || data26.phoneFollowUpRequired === void 0 && (missing4 = "phoneFollowUpRequired")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation", schemaPath: "#/properties/appointment/properties/cancellation/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                    return false;
                                                  } else {
                                                    const _errs62 = errors;
                                                    for (const key4 in data26) {
                                                      if (!(key4 === "reason" || key4 === "at" || key4 === "phoneFollowUpRequired")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation", schemaPath: "#/properties/appointment/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                                        return false;
                                                        break;
                                                      }
                                                    }
                                                    if (_errs62 === errors) {
                                                      if (data26.reason !== void 0) {
                                                        let data27 = data26.reason;
                                                        const _errs63 = errors;
                                                        if (typeof data27 !== "string") {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation/reason", schemaPath: "#/properties/appointment/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                        if (!(data27 === "clinic_rejected" || data27 === "slot_reassigned")) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation/reason", schemaPath: "#/properties/appointment/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointment.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                          return false;
                                                        }
                                                        var valid6 = _errs63 === errors;
                                                      } else {
                                                        var valid6 = true;
                                                      }
                                                      if (valid6) {
                                                        if (data26.at !== void 0) {
                                                          let data28 = data26.at;
                                                          const _errs65 = errors;
                                                          if (!(typeof data28 == "number" && (!(data28 % 1) && !isNaN(data28)) && isFinite(data28))) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation/at", schemaPath: "#/properties/appointment/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                            return false;
                                                          }
                                                          if (errors === _errs65) {
                                                            if (typeof data28 == "number" && isFinite(data28)) {
                                                              if (data28 > 9007199254740991 || isNaN(data28)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation/at", schemaPath: "#/properties/appointment/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                return false;
                                                              } else {
                                                                if (data28 < 1 || isNaN(data28)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation/at", schemaPath: "#/properties/appointment/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                  return false;
                                                                }
                                                              }
                                                            }
                                                          }
                                                          var valid6 = _errs65 === errors;
                                                        } else {
                                                          var valid6 = true;
                                                        }
                                                        if (valid6) {
                                                          if (data26.phoneFollowUpRequired !== void 0) {
                                                            const _errs67 = errors;
                                                            if (typeof data26.phoneFollowUpRequired !== "boolean") {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/appointment/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                              return false;
                                                            }
                                                            var valid6 = _errs67 === errors;
                                                          } else {
                                                            var valid6 = true;
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointment/cancellation", schemaPath: "#/properties/appointment/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                  return false;
                                                }
                                              }
                                              var valid1 = _errs60 === errors;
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
                            }
                          }
                        }
                      }
                    }
                  }
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/appointment", schemaPath: "#/properties/appointment/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.patient !== void 0) {
              let data30 = data.patient;
              const _errs69 = errors;
              if (errors === _errs69) {
                if (data30 && typeof data30 == "object" && !Array.isArray(data30)) {
                  let missing5;
                  if (data30.name === void 0 && (missing5 = "name") || data30.email === void 0 && (missing5 = "email") || data30.phone === void 0 && (missing5 = "phone")) {
                    validate10.errors = [{ instancePath: instancePath + "/patient", schemaPath: "#/properties/patient/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" }];
                    return false;
                  } else {
                    const _errs71 = errors;
                    for (const key5 in data30) {
                      if (!(key5 === "name" || key5 === "email" || key5 === "phone")) {
                        validate10.errors = [{ instancePath: instancePath + "/patient", schemaPath: "#/properties/patient/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" }];
                        return false;
                        break;
                      }
                    }
                    if (_errs71 === errors) {
                      if (data30.name !== void 0) {
                        let data31 = data30.name;
                        const _errs72 = errors;
                        if (errors === _errs72) {
                          if (typeof data31 === "string") {
                            if (func4(data31) > 100) {
                              validate10.errors = [{ instancePath: instancePath + "/patient/name", schemaPath: "#/properties/patient/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                              return false;
                            }
                          } else {
                            validate10.errors = [{ instancePath: instancePath + "/patient/name", schemaPath: "#/properties/patient/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                          }
                        }
                        var valid7 = _errs72 === errors;
                      } else {
                        var valid7 = true;
                      }
                      if (valid7) {
                        if (data30.email !== void 0) {
                          let data32 = data30.email;
                          const _errs74 = errors;
                          if (errors === _errs74) {
                            if (typeof data32 === "string") {
                              if (func4(data32) > 254) {
                                validate10.errors = [{ instancePath: instancePath + "/patient/email", schemaPath: "#/properties/patient/properties/email/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                return false;
                              } else {
                                if (func4(data32) < 3) {
                                  validate10.errors = [{ instancePath: instancePath + "/patient/email", schemaPath: "#/properties/patient/properties/email/minLength", keyword: "minLength", params: { limit: 3 }, message: "must NOT have fewer than 3 characters" }];
                                  return false;
                                } else {
                                  if (!pattern6.test(data32)) {
                                    validate10.errors = [{ instancePath: instancePath + "/patient/email", schemaPath: "#/properties/patient/properties/email/pattern", keyword: "pattern", params: { pattern: "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, message: 'must match pattern "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$"' }];
                                    return false;
                                  }
                                }
                              }
                            } else {
                              validate10.errors = [{ instancePath: instancePath + "/patient/email", schemaPath: "#/properties/patient/properties/email/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                              return false;
                            }
                          }
                          var valid7 = _errs74 === errors;
                        } else {
                          var valid7 = true;
                        }
                        if (valid7) {
                          if (data30.phone !== void 0) {
                            let data33 = data30.phone;
                            const _errs76 = errors;
                            if (errors === _errs76) {
                              if (typeof data33 === "string") {
                                if (func4(data33) > 30) {
                                  validate10.errors = [{ instancePath: instancePath + "/patient/phone", schemaPath: "#/properties/patient/properties/phone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                  return false;
                                } else {
                                  if (!pattern3.test(data33)) {
                                    validate10.errors = [{ instancePath: instancePath + "/patient/phone", schemaPath: "#/properties/patient/properties/phone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                    return false;
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/patient/phone", schemaPath: "#/properties/patient/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                            }
                            var valid7 = _errs76 === errors;
                          } else {
                            var valid7 = true;
                          }
                        }
                      }
                    }
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/patient", schemaPath: "#/properties/patient/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                  return false;
                }
              }
              var valid0 = _errs69 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.canManageConsultation !== void 0) {
                const _errs78 = errors;
                if (typeof data.canManageConsultation !== "boolean") {
                  validate10.errors = [{ instancePath: instancePath + "/canManageConsultation", schemaPath: "#/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                  return false;
                }
                var valid0 = _errs78 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.canConfirmBooking !== void 0) {
                  const _errs80 = errors;
                  if (typeof data.canConfirmBooking !== "boolean") {
                    validate10.errors = [{ instancePath: instancePath + "/canConfirmBooking", schemaPath: "#/properties/canConfirmBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                    return false;
                  }
                  var valid0 = _errs80 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.canRejectBooking !== void 0) {
                    const _errs82 = errors;
                    if (typeof data.canRejectBooking !== "boolean") {
                      validate10.errors = [{ instancePath: instancePath + "/canRejectBooking", schemaPath: "#/properties/canRejectBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                      return false;
                    }
                    var valid0 = _errs82 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.queueRank !== void 0) {
                      let data37 = data.queueRank;
                      const _errs84 = errors;
                      if (!(typeof data37 == "number" && (!(data37 % 1) && !isNaN(data37)) && isFinite(data37)) && data37 !== null) {
                        validate10.errors = [{ instancePath: instancePath + "/queueRank", schemaPath: "#/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                        return false;
                      }
                      if (errors === _errs84) {
                        if (typeof data37 == "number" && isFinite(data37)) {
                          if (data37 > 9007199254740991 || isNaN(data37)) {
                            validate10.errors = [{ instancePath: instancePath + "/queueRank", schemaPath: "#/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                            return false;
                          } else {
                            if (data37 < -9007199254740991 || isNaN(data37)) {
                              validate10.errors = [{ instancePath: instancePath + "/queueRank", schemaPath: "#/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
                              return false;
                            }
                          }
                        }
                      }
                      var valid0 = _errs84 === errors;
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
    } else {
      validate10.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
      return false;
    }
  }
  validate10.errors = vErrors;
  return errors === 0;
}
export {
  staff_appointment_default as default,
  validate
};
