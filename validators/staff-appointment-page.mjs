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

// staff-appointment-page.mjs
var validate = validate10;
var staff_appointment_page_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["appointments", "nextAfter"], "properties": { "appointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["appointment", "patient"], "properties": { "appointment": { "type": "object", "additionalProperties": false, "required": ["id", "slotId", "clinic", "practitioner", "startsAt", "endsAt", "kind", "status", "practitionerAvailable"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinic": { "type": "object", "additionalProperties": false, "description": "Deliberate public contact/location snapshot at booking, never the private workspace/account profile.", "required": ["clinicId", "slug", "name", "nameAr", "location", "locationAr", "publicPhone", "publicEmail", "timezone"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "pattern": "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, "timezone": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "status": { "type": "string", "description": "New booking requests create pending_approval and reserve their slot. Owner or office-assistant approval creates scheduled; rejection creates rejected and releases the slot. Historical scheduled appointments remain approved. Physical arrival and consultation transitions require approval.", "enum": ["pending_approval", "scheduled", "rejected", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "arrivalRequestedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First patient arrival request; optional for pre-arrival API compatibility." }, "checkedInAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First staff-confirmed physical arrival; optional for pre-arrival API compatibility." }, "practitionerAvailable": { "type": "boolean", "description": "Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared." } } }, "patient": { "type": "object", "additionalProperties": false, "required": ["name", "email", "phone"], "properties": { "name": { "type": "string", "maxLength": 100 }, "email": { "type": "string", "minLength": 3, "maxLength": 254, "pattern": "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, "phone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" } } }, "canApproveBooking": { "type": "boolean", "description": "Current owner or office-assistant permission for a pending request. Missing means false; the server always rechecks before deciding." }, "canManageConsultation": { "type": "boolean", "description": "Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions." } } } }, "nextAfter": { "type": "string", "nullable": true, "maxLength": 128, "pattern": "^[A-Za-z0-9_-]+$" } } };
var func2 = Object.prototype.hasOwnProperty;
var func4 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
var pattern3 = new RegExp("^[0-9+() .-]*$", "u");
var pattern4 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
var pattern5 = new RegExp("^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$", "u");
var pattern7 = new RegExp("^[A-Za-z0-9_-]+$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.appointments === void 0 && (missing0 = "appointments") || data.nextAfter === void 0 && (missing0 = "nextAfter")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "appointments" || key0 === "nextAfter")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.appointments !== void 0) {
            let data0 = data.appointments;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 50) {
                  validate10.errors = [{ instancePath: instancePath + "/appointments", schemaPath: "#/properties/appointments/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
                  return false;
                } else {
                  var valid1 = true;
                  const len0 = data0.length;
                  for (let i0 = 0; i0 < len0; i0++) {
                    let data1 = data0[i0];
                    const _errs4 = errors;
                    if (errors === _errs4) {
                      if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
                        let missing1;
                        if (data1.appointment === void 0 && (missing1 = "appointment") || data1.patient === void 0 && (missing1 = "patient")) {
                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!(key1 === "appointment" || key1 === "patient" || key1 === "canApproveBooking" || key1 === "canManageConsultation")) {
                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs6 === errors) {
                            if (data1.appointment !== void 0) {
                              let data2 = data1.appointment;
                              const _errs7 = errors;
                              if (errors === _errs7) {
                                if (data2 && typeof data2 == "object" && !Array.isArray(data2)) {
                                  let missing2;
                                  if (data2.id === void 0 && (missing2 = "id") || data2.slotId === void 0 && (missing2 = "slotId") || data2.clinic === void 0 && (missing2 = "clinic") || data2.practitioner === void 0 && (missing2 = "practitioner") || data2.startsAt === void 0 && (missing2 = "startsAt") || data2.endsAt === void 0 && (missing2 = "endsAt") || data2.kind === void 0 && (missing2 = "kind") || data2.status === void 0 && (missing2 = "status") || data2.practitionerAvailable === void 0 && (missing2 = "practitionerAvailable")) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                    return false;
                                  } else {
                                    const _errs9 = errors;
                                    for (const key2 in data2) {
                                      if (!func2.call(schema11.properties.appointments.items.properties.appointment.properties, key2)) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                        return false;
                                        break;
                                      }
                                    }
                                    if (_errs9 === errors) {
                                      if (data2.id !== void 0) {
                                        let data3 = data2.id;
                                        const _errs10 = errors;
                                        if (errors === _errs10) {
                                          if (typeof data3 === "string") {
                                            if (!pattern0.test(data3)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/id", schemaPath: "#/properties/appointments/items/properties/appointment/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                              return false;
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/id", schemaPath: "#/properties/appointments/items/properties/appointment/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid3 = _errs10 === errors;
                                      } else {
                                        var valid3 = true;
                                      }
                                      if (valid3) {
                                        if (data2.slotId !== void 0) {
                                          let data4 = data2.slotId;
                                          const _errs12 = errors;
                                          if (errors === _errs12) {
                                            if (typeof data4 === "string") {
                                              if (!pattern0.test(data4)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/slotId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/slotId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid3 = _errs12 === errors;
                                        } else {
                                          var valid3 = true;
                                        }
                                        if (valid3) {
                                          if (data2.clinic !== void 0) {
                                            let data5 = data2.clinic;
                                            const _errs14 = errors;
                                            if (errors === _errs14) {
                                              if (data5 && typeof data5 == "object" && !Array.isArray(data5)) {
                                                let missing3;
                                                if (data5.clinicId === void 0 && (missing3 = "clinicId") || data5.slug === void 0 && (missing3 = "slug") || data5.name === void 0 && (missing3 = "name") || data5.nameAr === void 0 && (missing3 = "nameAr") || data5.location === void 0 && (missing3 = "location") || data5.locationAr === void 0 && (missing3 = "locationAr") || data5.publicPhone === void 0 && (missing3 = "publicPhone") || data5.publicEmail === void 0 && (missing3 = "publicEmail") || data5.timezone === void 0 && (missing3 = "timezone")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                                  return false;
                                                } else {
                                                  const _errs16 = errors;
                                                  for (const key3 in data5) {
                                                    if (!func2.call(schema11.properties.appointments.items.properties.appointment.properties.clinic.properties, key3)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                                      return false;
                                                      break;
                                                    }
                                                  }
                                                  if (_errs16 === errors) {
                                                    if (data5.clinicId !== void 0) {
                                                      let data6 = data5.clinicId;
                                                      const _errs17 = errors;
                                                      if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs17) {
                                                        if (typeof data6 == "number" && isFinite(data6)) {
                                                          if (data6 > 9007199254740991 || isNaN(data6)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                            return false;
                                                          } else {
                                                            if (data6 < 1 || isNaN(data6)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      }
                                                      var valid4 = _errs17 === errors;
                                                    } else {
                                                      var valid4 = true;
                                                    }
                                                    if (valid4) {
                                                      if (data5.slug !== void 0) {
                                                        let data7 = data5.slug;
                                                        const _errs19 = errors;
                                                        if (errors === _errs19) {
                                                          if (typeof data7 === "string") {
                                                            if (!pattern2.test(data7)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/slug", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/slug/pattern", keyword: "pattern", params: { pattern: "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, message: 'must match pattern "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"' }];
                                                              return false;
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/slug", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid4 = _errs19 === errors;
                                                      } else {
                                                        var valid4 = true;
                                                      }
                                                      if (valid4) {
                                                        if (data5.name !== void 0) {
                                                          let data8 = data5.name;
                                                          const _errs21 = errors;
                                                          if (errors === _errs21) {
                                                            if (typeof data8 === "string") {
                                                              if (func4(data8) > 100) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                return false;
                                                              } else {
                                                                if (func4(data8) < 2) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                  return false;
                                                                }
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid4 = _errs21 === errors;
                                                        } else {
                                                          var valid4 = true;
                                                        }
                                                        if (valid4) {
                                                          if (data5.nameAr !== void 0) {
                                                            let data9 = data5.nameAr;
                                                            const _errs23 = errors;
                                                            if (errors === _errs23) {
                                                              if (typeof data9 === "string") {
                                                                if (func4(data9) > 100) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                  return false;
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid4 = _errs23 === errors;
                                                          } else {
                                                            var valid4 = true;
                                                          }
                                                          if (valid4) {
                                                            if (data5.location !== void 0) {
                                                              let data10 = data5.location;
                                                              const _errs25 = errors;
                                                              if (errors === _errs25) {
                                                                if (typeof data10 === "string") {
                                                                  if (func4(data10) > 160) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                                    return false;
                                                                  } else {
                                                                    if (func4(data10) < 2) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                } else {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                  return false;
                                                                }
                                                              }
                                                              var valid4 = _errs25 === errors;
                                                            } else {
                                                              var valid4 = true;
                                                            }
                                                            if (valid4) {
                                                              if (data5.locationAr !== void 0) {
                                                                let data11 = data5.locationAr;
                                                                const _errs27 = errors;
                                                                if (errors === _errs27) {
                                                                  if (typeof data11 === "string") {
                                                                    if (func4(data11) > 160) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                                      return false;
                                                                    }
                                                                  } else {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                  }
                                                                }
                                                                var valid4 = _errs27 === errors;
                                                              } else {
                                                                var valid4 = true;
                                                              }
                                                              if (valid4) {
                                                                if (data5.publicPhone !== void 0) {
                                                                  let data12 = data5.publicPhone;
                                                                  const _errs29 = errors;
                                                                  if (errors === _errs29) {
                                                                    if (typeof data12 === "string") {
                                                                      if (func4(data12) > 30) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                                        return false;
                                                                      } else {
                                                                        if (!pattern3.test(data12)) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                    } else {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                  var valid4 = _errs29 === errors;
                                                                } else {
                                                                  var valid4 = true;
                                                                }
                                                                if (valid4) {
                                                                  if (data5.publicEmail !== void 0) {
                                                                    let data13 = data5.publicEmail;
                                                                    const _errs31 = errors;
                                                                    if (errors === _errs31) {
                                                                      if (typeof data13 === "string") {
                                                                        if (func4(data13) > 254) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                                          return false;
                                                                        } else {
                                                                          if (!pattern4.test(data13)) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                                            return false;
                                                                          }
                                                                        }
                                                                      } else {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                        return false;
                                                                      }
                                                                    }
                                                                    var valid4 = _errs31 === errors;
                                                                  } else {
                                                                    var valid4 = true;
                                                                  }
                                                                  if (valid4) {
                                                                    if (data5.timezone !== void 0) {
                                                                      let data14 = data5.timezone;
                                                                      const _errs33 = errors;
                                                                      if (errors === _errs33) {
                                                                        if (typeof data14 === "string") {
                                                                          if (func4(data14) > 100) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                            return false;
                                                                          } else {
                                                                            if (func4(data14) < 1) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                              return false;
                                                                            }
                                                                          }
                                                                        } else {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                      var valid4 = _errs33 === errors;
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
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                              }
                                            }
                                            var valid3 = _errs14 === errors;
                                          } else {
                                            var valid3 = true;
                                          }
                                          if (valid3) {
                                            if (data2.practitioner !== void 0) {
                                              let data15 = data2.practitioner;
                                              const _errs35 = errors;
                                              if (errors === _errs35) {
                                                if (data15 && typeof data15 == "object" && !Array.isArray(data15)) {
                                                  let missing4;
                                                  if (data15.publicName === void 0 && (missing4 = "publicName") || data15.publicNameAr === void 0 && (missing4 = "publicNameAr")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                    return false;
                                                  } else {
                                                    const _errs37 = errors;
                                                    for (const key4 in data15) {
                                                      if (!(key4 === "publicName" || key4 === "publicNameAr")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                                        return false;
                                                        break;
                                                      }
                                                    }
                                                    if (_errs37 === errors) {
                                                      if (data15.publicName !== void 0) {
                                                        let data16 = data15.publicName;
                                                        const _errs38 = errors;
                                                        if (errors === _errs38) {
                                                          if (typeof data16 === "string") {
                                                            if (func4(data16) > 100) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                              return false;
                                                            } else {
                                                              if (func4(data16) < 2) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                return false;
                                                              }
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid5 = _errs38 === errors;
                                                      } else {
                                                        var valid5 = true;
                                                      }
                                                      if (valid5) {
                                                        if (data15.publicNameAr !== void 0) {
                                                          let data17 = data15.publicNameAr;
                                                          const _errs40 = errors;
                                                          if (errors === _errs40) {
                                                            if (typeof data17 === "string") {
                                                              if (func4(data17) > 100) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                return false;
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid5 = _errs40 === errors;
                                                        } else {
                                                          var valid5 = true;
                                                        }
                                                      }
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                  return false;
                                                }
                                              }
                                              var valid3 = _errs35 === errors;
                                            } else {
                                              var valid3 = true;
                                            }
                                            if (valid3) {
                                              if (data2.startsAt !== void 0) {
                                                let data18 = data2.startsAt;
                                                const _errs42 = errors;
                                                if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18))) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                  return false;
                                                }
                                                if (errors === _errs42) {
                                                  if (typeof data18 == "number" && isFinite(data18)) {
                                                    if (data18 > 9007199254740991 || isNaN(data18)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                      return false;
                                                    } else {
                                                      if (data18 < 1 || isNaN(data18)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                        return false;
                                                      }
                                                    }
                                                  }
                                                }
                                                var valid3 = _errs42 === errors;
                                              } else {
                                                var valid3 = true;
                                              }
                                              if (valid3) {
                                                if (data2.endsAt !== void 0) {
                                                  let data19 = data2.endsAt;
                                                  const _errs44 = errors;
                                                  if (!(typeof data19 == "number" && (!(data19 % 1) && !isNaN(data19)) && isFinite(data19))) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                    return false;
                                                  }
                                                  if (errors === _errs44) {
                                                    if (typeof data19 == "number" && isFinite(data19)) {
                                                      if (data19 > 9007199254740991 || isNaN(data19)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                        return false;
                                                      } else {
                                                        if (data19 < 1 || isNaN(data19)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  }
                                                  var valid3 = _errs44 === errors;
                                                } else {
                                                  var valid3 = true;
                                                }
                                                if (valid3) {
                                                  if (data2.kind !== void 0) {
                                                    let data20 = data2.kind;
                                                    const _errs46 = errors;
                                                    if (typeof data20 !== "string") {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/kind", schemaPath: "#/properties/appointments/items/properties/appointment/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                    if (!(data20 === "clinic" || data20 === "video")) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/kind", schemaPath: "#/properties/appointments/items/properties/appointment/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                                      return false;
                                                    }
                                                    var valid3 = _errs46 === errors;
                                                  } else {
                                                    var valid3 = true;
                                                  }
                                                  if (valid3) {
                                                    if (data2.status !== void 0) {
                                                      let data21 = data2.status;
                                                      const _errs48 = errors;
                                                      if (typeof data21 !== "string") {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/status", schemaPath: "#/properties/appointments/items/properties/appointment/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                      if (!(data21 === "pending_approval" || data21 === "scheduled" || data21 === "rejected" || data21 === "checked_in" || data21 === "in_consultation" || data21 === "completed" || data21 === "cancelled" || data21 === "no_show")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/status", schemaPath: "#/properties/appointments/items/properties/appointment/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                                        return false;
                                                      }
                                                      var valid3 = _errs48 === errors;
                                                    } else {
                                                      var valid3 = true;
                                                    }
                                                    if (valid3) {
                                                      if (data2.arrivalRequestedAt !== void 0) {
                                                        let data22 = data2.arrivalRequestedAt;
                                                        const _errs50 = errors;
                                                        if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22)) && data22 !== null) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                          return false;
                                                        }
                                                        if (errors === _errs50) {
                                                          if (typeof data22 == "number" && isFinite(data22)) {
                                                            if (data22 > 9007199254740991 || isNaN(data22)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                              return false;
                                                            } else {
                                                              if (data22 < 1 || isNaN(data22)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                return false;
                                                              }
                                                            }
                                                          }
                                                        }
                                                        var valid3 = _errs50 === errors;
                                                      } else {
                                                        var valid3 = true;
                                                      }
                                                      if (valid3) {
                                                        if (data2.checkedInAt !== void 0) {
                                                          let data23 = data2.checkedInAt;
                                                          const _errs53 = errors;
                                                          if (!(typeof data23 == "number" && (!(data23 % 1) && !isNaN(data23)) && isFinite(data23)) && data23 !== null) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                            return false;
                                                          }
                                                          if (errors === _errs53) {
                                                            if (typeof data23 == "number" && isFinite(data23)) {
                                                              if (data23 > 9007199254740991 || isNaN(data23)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                return false;
                                                              } else {
                                                                if (data23 < 1 || isNaN(data23)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                  return false;
                                                                }
                                                              }
                                                            }
                                                          }
                                                          var valid3 = _errs53 === errors;
                                                        } else {
                                                          var valid3 = true;
                                                        }
                                                        if (valid3) {
                                                          if (data2.practitionerAvailable !== void 0) {
                                                            const _errs56 = errors;
                                                            if (typeof data2.practitionerAvailable !== "boolean") {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitionerAvailable", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                              return false;
                                                            }
                                                            var valid3 = _errs56 === errors;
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
                              var valid2 = _errs7 === errors;
                            } else {
                              var valid2 = true;
                            }
                            if (valid2) {
                              if (data1.patient !== void 0) {
                                let data25 = data1.patient;
                                const _errs58 = errors;
                                if (errors === _errs58) {
                                  if (data25 && typeof data25 == "object" && !Array.isArray(data25)) {
                                    let missing5;
                                    if (data25.name === void 0 && (missing5 = "name") || data25.email === void 0 && (missing5 = "email") || data25.phone === void 0 && (missing5 = "phone")) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" }];
                                      return false;
                                    } else {
                                      const _errs60 = errors;
                                      for (const key5 in data25) {
                                        if (!(key5 === "name" || key5 === "email" || key5 === "phone")) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" }];
                                          return false;
                                          break;
                                        }
                                      }
                                      if (_errs60 === errors) {
                                        if (data25.name !== void 0) {
                                          let data26 = data25.name;
                                          const _errs61 = errors;
                                          if (errors === _errs61) {
                                            if (typeof data26 === "string") {
                                              if (func4(data26) > 100) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/name", schemaPath: "#/properties/appointments/items/properties/patient/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/name", schemaPath: "#/properties/appointments/items/properties/patient/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid6 = _errs61 === errors;
                                        } else {
                                          var valid6 = true;
                                        }
                                        if (valid6) {
                                          if (data25.email !== void 0) {
                                            let data27 = data25.email;
                                            const _errs63 = errors;
                                            if (errors === _errs63) {
                                              if (typeof data27 === "string") {
                                                if (func4(data27) > 254) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                  return false;
                                                } else {
                                                  if (func4(data27) < 3) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/minLength", keyword: "minLength", params: { limit: 3 }, message: "must NOT have fewer than 3 characters" }];
                                                    return false;
                                                  } else {
                                                    if (!pattern5.test(data27)) {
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
                                            var valid6 = _errs63 === errors;
                                          } else {
                                            var valid6 = true;
                                          }
                                          if (valid6) {
                                            if (data25.phone !== void 0) {
                                              let data28 = data25.phone;
                                              const _errs65 = errors;
                                              if (errors === _errs65) {
                                                if (typeof data28 === "string") {
                                                  if (func4(data28) > 30) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                    return false;
                                                  } else {
                                                    if (!pattern3.test(data28)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                      return false;
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid6 = _errs65 === errors;
                                            } else {
                                              var valid6 = true;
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
                                var valid2 = _errs58 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.canApproveBooking !== void 0) {
                                  const _errs67 = errors;
                                  if (typeof data1.canApproveBooking !== "boolean") {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canApproveBooking", schemaPath: "#/properties/appointments/items/properties/canApproveBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                    return false;
                                  }
                                  var valid2 = _errs67 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.canManageConsultation !== void 0) {
                                    const _errs69 = errors;
                                    if (typeof data1.canManageConsultation !== "boolean") {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canManageConsultation", schemaPath: "#/properties/appointments/items/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                      return false;
                                    }
                                    var valid2 = _errs69 === errors;
                                  } else {
                                    var valid2 = true;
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
                    var valid1 = _errs4 === errors;
                    if (!valid1) {
                      break;
                    }
                  }
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/appointments", schemaPath: "#/properties/appointments/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.nextAfter !== void 0) {
              let data31 = data.nextAfter;
              const _errs71 = errors;
              if (typeof data31 !== "string" && data31 !== null) {
                validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
              if (errors === _errs71) {
                if (typeof data31 === "string") {
                  if (func4(data31) > 128) {
                    validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/maxLength", keyword: "maxLength", params: { limit: 128 }, message: "must NOT have more than 128 characters" }];
                    return false;
                  } else {
                    if (!pattern7.test(data31)) {
                      validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs71 === errors;
            } else {
              var valid0 = true;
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
  staff_appointment_page_default as default,
  validate
};
