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

// patient-appointment-page.mjs
var validate = validate10;
var patient_appointment_page_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["appointments", "nextAfter"], "properties": { "appointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["id", "slotId", "clinic", "practitioner", "startsAt", "endsAt", "kind", "status", "practitionerAvailable"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinic": { "type": "object", "additionalProperties": false, "description": "Deliberate public contact/location snapshot at booking, never the private workspace/account profile.", "required": ["clinicId", "slug", "name", "nameAr", "location", "locationAr", "publicPhone", "publicEmail", "timezone"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "pattern": "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "additionalPublicPhones": { "type": "array", "maxItems": 4, "uniqueItems": true, "description": "Optional additional owner-published clinic numbers. The legacy publicPhone stays the primary number; absent means unchanged on older profile writes.", "items": { "type": "string", "minLength": 1, "maxLength": 30, "pattern": "^(?=.*[0-9])[0-9+() .-]+$" } }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, "timezone": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "status": { "type": "string", "description": "Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged.", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "arrivalRequestedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First patient arrival request; optional for pre-arrival API compatibility." }, "checkedInAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First staff-confirmed physical arrival; optional for pre-arrival API compatibility." }, "practitionerAvailable": { "type": "boolean", "description": "Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared." }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First clinic booking confirmation, distinct from physical arrival. Missing/null means reserved without recorded clinic confirmation." }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } } } }, "nextAfter": { "type": "string", "nullable": true, "maxLength": 128, "pattern": "^[A-Za-z0-9_-]+$" } } };
var func2 = Object.prototype.hasOwnProperty;
var func4 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
var pattern3 = new RegExp("^[0-9+() .-]*$", "u");
var pattern4 = new RegExp("^(?=.*[0-9])[0-9+() .-]+$", "u");
var pattern5 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
var pattern6 = new RegExp("^[A-Za-z0-9_-]+$", "u");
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
                        if (data1.id === void 0 && (missing1 = "id") || data1.slotId === void 0 && (missing1 = "slotId") || data1.clinic === void 0 && (missing1 = "clinic") || data1.practitioner === void 0 && (missing1 = "practitioner") || data1.startsAt === void 0 && (missing1 = "startsAt") || data1.endsAt === void 0 && (missing1 = "endsAt") || data1.kind === void 0 && (missing1 = "kind") || data1.status === void 0 && (missing1 = "status") || data1.practitionerAvailable === void 0 && (missing1 = "practitionerAvailable")) {
                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!func2.call(schema11.properties.appointments.items.properties, key1)) {
                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs6 === errors) {
                            if (data1.id !== void 0) {
                              let data2 = data1.id;
                              const _errs7 = errors;
                              if (errors === _errs7) {
                                if (typeof data2 === "string") {
                                  if (!pattern0.test(data2)) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/id", schemaPath: "#/properties/appointments/items/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                    return false;
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/id", schemaPath: "#/properties/appointments/items/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid2 = _errs7 === errors;
                            } else {
                              var valid2 = true;
                            }
                            if (valid2) {
                              if (data1.slotId !== void 0) {
                                let data3 = data1.slotId;
                                const _errs9 = errors;
                                if (errors === _errs9) {
                                  if (typeof data3 === "string") {
                                    if (!pattern0.test(data3)) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/slotId", schemaPath: "#/properties/appointments/items/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                      return false;
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/slotId", schemaPath: "#/properties/appointments/items/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid2 = _errs9 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.clinic !== void 0) {
                                  let data4 = data1.clinic;
                                  const _errs11 = errors;
                                  if (errors === _errs11) {
                                    if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
                                      let missing2;
                                      if (data4.clinicId === void 0 && (missing2 = "clinicId") || data4.slug === void 0 && (missing2 = "slug") || data4.name === void 0 && (missing2 = "name") || data4.nameAr === void 0 && (missing2 = "nameAr") || data4.location === void 0 && (missing2 = "location") || data4.locationAr === void 0 && (missing2 = "locationAr") || data4.publicPhone === void 0 && (missing2 = "publicPhone") || data4.publicEmail === void 0 && (missing2 = "publicEmail") || data4.timezone === void 0 && (missing2 = "timezone")) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic", schemaPath: "#/properties/appointments/items/properties/clinic/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                        return false;
                                      } else {
                                        const _errs13 = errors;
                                        for (const key2 in data4) {
                                          if (!func2.call(schema11.properties.appointments.items.properties.clinic.properties, key2)) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic", schemaPath: "#/properties/appointments/items/properties/clinic/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                            return false;
                                            break;
                                          }
                                        }
                                        if (_errs13 === errors) {
                                          if (data4.clinicId !== void 0) {
                                            let data5 = data4.clinicId;
                                            const _errs14 = errors;
                                            if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/clinic/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                              return false;
                                            }
                                            if (errors === _errs14) {
                                              if (typeof data5 == "number" && isFinite(data5)) {
                                                if (data5 > 9007199254740991 || isNaN(data5)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/clinic/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                  return false;
                                                } else {
                                                  if (data5 < 1 || isNaN(data5)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/clinic/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            var valid3 = _errs14 === errors;
                                          } else {
                                            var valid3 = true;
                                          }
                                          if (valid3) {
                                            if (data4.slug !== void 0) {
                                              let data6 = data4.slug;
                                              const _errs16 = errors;
                                              if (errors === _errs16) {
                                                if (typeof data6 === "string") {
                                                  if (!pattern2.test(data6)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/slug", schemaPath: "#/properties/appointments/items/properties/clinic/properties/slug/pattern", keyword: "pattern", params: { pattern: "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, message: 'must match pattern "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"' }];
                                                    return false;
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/slug", schemaPath: "#/properties/appointments/items/properties/clinic/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid3 = _errs16 === errors;
                                            } else {
                                              var valid3 = true;
                                            }
                                            if (valid3) {
                                              if (data4.name !== void 0) {
                                                let data7 = data4.name;
                                                const _errs18 = errors;
                                                if (errors === _errs18) {
                                                  if (typeof data7 === "string") {
                                                    if (func4(data7) > 100) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/name", schemaPath: "#/properties/appointments/items/properties/clinic/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                      return false;
                                                    } else {
                                                      if (func4(data7) < 2) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/name", schemaPath: "#/properties/appointments/items/properties/clinic/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                        return false;
                                                      }
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/name", schemaPath: "#/properties/appointments/items/properties/clinic/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid3 = _errs18 === errors;
                                              } else {
                                                var valid3 = true;
                                              }
                                              if (valid3) {
                                                if (data4.nameAr !== void 0) {
                                                  let data8 = data4.nameAr;
                                                  const _errs20 = errors;
                                                  if (errors === _errs20) {
                                                    if (typeof data8 === "string") {
                                                      if (func4(data8) > 100) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/clinic/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                        return false;
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/clinic/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid3 = _errs20 === errors;
                                                } else {
                                                  var valid3 = true;
                                                }
                                                if (valid3) {
                                                  if (data4.location !== void 0) {
                                                    let data9 = data4.location;
                                                    const _errs22 = errors;
                                                    if (errors === _errs22) {
                                                      if (typeof data9 === "string") {
                                                        if (func4(data9) > 160) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/location", schemaPath: "#/properties/appointments/items/properties/clinic/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                          return false;
                                                        } else {
                                                          if (func4(data9) < 2) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/location", schemaPath: "#/properties/appointments/items/properties/clinic/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                            return false;
                                                          }
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/location", schemaPath: "#/properties/appointments/items/properties/clinic/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid3 = _errs22 === errors;
                                                  } else {
                                                    var valid3 = true;
                                                  }
                                                  if (valid3) {
                                                    if (data4.locationAr !== void 0) {
                                                      let data10 = data4.locationAr;
                                                      const _errs24 = errors;
                                                      if (errors === _errs24) {
                                                        if (typeof data10 === "string") {
                                                          if (func4(data10) > 160) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/clinic/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                            return false;
                                                          }
                                                        } else {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/clinic/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid3 = _errs24 === errors;
                                                    } else {
                                                      var valid3 = true;
                                                    }
                                                    if (valid3) {
                                                      if (data4.publicPhone !== void 0) {
                                                        let data11 = data4.publicPhone;
                                                        const _errs26 = errors;
                                                        if (errors === _errs26) {
                                                          if (typeof data11 === "string") {
                                                            if (func4(data11) > 30) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/clinic/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                              return false;
                                                            } else {
                                                              if (!pattern3.test(data11)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/clinic/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                                return false;
                                                              }
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/clinic/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid3 = _errs26 === errors;
                                                      } else {
                                                        var valid3 = true;
                                                      }
                                                      if (valid3) {
                                                        if (data4.additionalPublicPhones !== void 0) {
                                                          let data12 = data4.additionalPublicPhones;
                                                          const _errs28 = errors;
                                                          if (errors === _errs28) {
                                                            if (Array.isArray(data12)) {
                                                              if (data12.length > 4) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/clinic/properties/additionalPublicPhones/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                                                return false;
                                                              } else {
                                                                var valid4 = true;
                                                                const len1 = data12.length;
                                                                for (let i1 = 0; i1 < len1; i1++) {
                                                                  let data13 = data12[i1];
                                                                  const _errs30 = errors;
                                                                  if (errors === _errs30) {
                                                                    if (typeof data13 === "string") {
                                                                      if (func4(data13) > 30) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/clinic/properties/additionalPublicPhones/items/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                                        return false;
                                                                      } else {
                                                                        if (func4(data13) < 1) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/clinic/properties/additionalPublicPhones/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                          return false;
                                                                        } else {
                                                                          if (!pattern4.test(data13)) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/clinic/properties/additionalPublicPhones/items/pattern", keyword: "pattern", params: { pattern: "^(?=.*[0-9])[0-9+() .-]+$" }, message: 'must match pattern "^(?=.*[0-9])[0-9+() .-]+$"' }];
                                                                            return false;
                                                                          }
                                                                        }
                                                                      }
                                                                    } else {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/clinic/properties/additionalPublicPhones/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                  var valid4 = _errs30 === errors;
                                                                  if (!valid4) {
                                                                    break;
                                                                  }
                                                                }
                                                                if (valid4) {
                                                                  let i2 = data12.length;
                                                                  let j0;
                                                                  if (i2 > 1) {
                                                                    const indices0 = {};
                                                                    for (; i2--; ) {
                                                                      let item0 = data12[i2];
                                                                      if (typeof item0 !== "string") {
                                                                        continue;
                                                                      }
                                                                      if (typeof indices0[item0] == "number") {
                                                                        j0 = indices0[item0];
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/clinic/properties/additionalPublicPhones/uniqueItems", keyword: "uniqueItems", params: { i: i2, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i2 + " are identical)" }];
                                                                        return false;
                                                                        break;
                                                                      }
                                                                      indices0[item0] = i2;
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/clinic/properties/additionalPublicPhones/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid3 = _errs28 === errors;
                                                        } else {
                                                          var valid3 = true;
                                                        }
                                                        if (valid3) {
                                                          if (data4.publicEmail !== void 0) {
                                                            let data14 = data4.publicEmail;
                                                            const _errs32 = errors;
                                                            if (errors === _errs32) {
                                                              if (typeof data14 === "string") {
                                                                if (func4(data14) > 254) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/clinic/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                                  return false;
                                                                } else {
                                                                  if (!pattern5.test(data14)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/clinic/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                                    return false;
                                                                  }
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/clinic/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid3 = _errs32 === errors;
                                                          } else {
                                                            var valid3 = true;
                                                          }
                                                          if (valid3) {
                                                            if (data4.timezone !== void 0) {
                                                              let data15 = data4.timezone;
                                                              const _errs34 = errors;
                                                              if (errors === _errs34) {
                                                                if (typeof data15 === "string") {
                                                                  if (func4(data15) > 100) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/clinic/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                    return false;
                                                                  } else {
                                                                    if (func4(data15) < 1) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/clinic/properties/timezone/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                } else {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/clinic/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                  return false;
                                                                }
                                                              }
                                                              var valid3 = _errs34 === errors;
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
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinic", schemaPath: "#/properties/appointments/items/properties/clinic/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs11 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.practitioner !== void 0) {
                                    let data16 = data1.practitioner;
                                    const _errs36 = errors;
                                    if (errors === _errs36) {
                                      if (data16 && typeof data16 == "object" && !Array.isArray(data16)) {
                                        let missing3;
                                        if (data16.publicName === void 0 && (missing3 = "publicName") || data16.publicNameAr === void 0 && (missing3 = "publicNameAr")) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner", schemaPath: "#/properties/appointments/items/properties/practitioner/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                          return false;
                                        } else {
                                          const _errs38 = errors;
                                          for (const key3 in data16) {
                                            if (!(key3 === "publicName" || key3 === "publicNameAr")) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner", schemaPath: "#/properties/appointments/items/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                              return false;
                                              break;
                                            }
                                          }
                                          if (_errs38 === errors) {
                                            if (data16.publicName !== void 0) {
                                              let data17 = data16.publicName;
                                              const _errs39 = errors;
                                              if (errors === _errs39) {
                                                if (typeof data17 === "string") {
                                                  if (func4(data17) > 100) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                    return false;
                                                  } else {
                                                    if (func4(data17) < 2) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                      return false;
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid6 = _errs39 === errors;
                                            } else {
                                              var valid6 = true;
                                            }
                                            if (valid6) {
                                              if (data16.publicNameAr !== void 0) {
                                                let data18 = data16.publicNameAr;
                                                const _errs41 = errors;
                                                if (errors === _errs41) {
                                                  if (typeof data18 === "string") {
                                                    if (func4(data18) > 100) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                      return false;
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid6 = _errs41 === errors;
                                              } else {
                                                var valid6 = true;
                                              }
                                            }
                                          }
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner", schemaPath: "#/properties/appointments/items/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                        return false;
                                      }
                                    }
                                    var valid2 = _errs36 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.startsAt !== void 0) {
                                      let data19 = data1.startsAt;
                                      const _errs43 = errors;
                                      if (!(typeof data19 == "number" && (!(data19 % 1) && !isNaN(data19)) && isFinite(data19))) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/startsAt", schemaPath: "#/properties/appointments/items/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                        return false;
                                      }
                                      if (errors === _errs43) {
                                        if (typeof data19 == "number" && isFinite(data19)) {
                                          if (data19 > 9007199254740991 || isNaN(data19)) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/startsAt", schemaPath: "#/properties/appointments/items/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                            return false;
                                          } else {
                                            if (data19 < 1 || isNaN(data19)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/startsAt", schemaPath: "#/properties/appointments/items/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                              return false;
                                            }
                                          }
                                        }
                                      }
                                      var valid2 = _errs43 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.endsAt !== void 0) {
                                        let data20 = data1.endsAt;
                                        const _errs45 = errors;
                                        if (!(typeof data20 == "number" && (!(data20 % 1) && !isNaN(data20)) && isFinite(data20))) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/endsAt", schemaPath: "#/properties/appointments/items/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                          return false;
                                        }
                                        if (errors === _errs45) {
                                          if (typeof data20 == "number" && isFinite(data20)) {
                                            if (data20 > 9007199254740991 || isNaN(data20)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/endsAt", schemaPath: "#/properties/appointments/items/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                              return false;
                                            } else {
                                              if (data20 < 1 || isNaN(data20)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/endsAt", schemaPath: "#/properties/appointments/items/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                        var valid2 = _errs45 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                      if (valid2) {
                                        if (data1.kind !== void 0) {
                                          let data21 = data1.kind;
                                          const _errs47 = errors;
                                          if (typeof data21 !== "string") {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/kind", schemaPath: "#/properties/appointments/items/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                          if (!(data21 === "clinic" || data21 === "video")) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/kind", schemaPath: "#/properties/appointments/items/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                            return false;
                                          }
                                          var valid2 = _errs47 === errors;
                                        } else {
                                          var valid2 = true;
                                        }
                                        if (valid2) {
                                          if (data1.status !== void 0) {
                                            let data22 = data1.status;
                                            const _errs49 = errors;
                                            if (typeof data22 !== "string") {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/status", schemaPath: "#/properties/appointments/items/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                            if (!(data22 === "scheduled" || data22 === "checked_in" || data22 === "in_consultation" || data22 === "completed" || data22 === "cancelled" || data22 === "no_show")) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/status", schemaPath: "#/properties/appointments/items/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                              return false;
                                            }
                                            var valid2 = _errs49 === errors;
                                          } else {
                                            var valid2 = true;
                                          }
                                          if (valid2) {
                                            if (data1.arrivalRequestedAt !== void 0) {
                                              let data23 = data1.arrivalRequestedAt;
                                              const _errs51 = errors;
                                              if (!(typeof data23 == "number" && (!(data23 % 1) && !isNaN(data23)) && isFinite(data23)) && data23 !== null) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/arrivalRequestedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                return false;
                                              }
                                              if (errors === _errs51) {
                                                if (typeof data23 == "number" && isFinite(data23)) {
                                                  if (data23 > 9007199254740991 || isNaN(data23)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/arrivalRequestedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                    return false;
                                                  } else {
                                                    if (data23 < 1 || isNaN(data23)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/arrivalRequestedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                      return false;
                                                    }
                                                  }
                                                }
                                              }
                                              var valid2 = _errs51 === errors;
                                            } else {
                                              var valid2 = true;
                                            }
                                            if (valid2) {
                                              if (data1.checkedInAt !== void 0) {
                                                let data24 = data1.checkedInAt;
                                                const _errs54 = errors;
                                                if (!(typeof data24 == "number" && (!(data24 % 1) && !isNaN(data24)) && isFinite(data24)) && data24 !== null) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/checkedInAt", schemaPath: "#/properties/appointments/items/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                  return false;
                                                }
                                                if (errors === _errs54) {
                                                  if (typeof data24 == "number" && isFinite(data24)) {
                                                    if (data24 > 9007199254740991 || isNaN(data24)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/checkedInAt", schemaPath: "#/properties/appointments/items/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                      return false;
                                                    } else {
                                                      if (data24 < 1 || isNaN(data24)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/checkedInAt", schemaPath: "#/properties/appointments/items/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                        return false;
                                                      }
                                                    }
                                                  }
                                                }
                                                var valid2 = _errs54 === errors;
                                              } else {
                                                var valid2 = true;
                                              }
                                              if (valid2) {
                                                if (data1.practitionerAvailable !== void 0) {
                                                  const _errs57 = errors;
                                                  if (typeof data1.practitionerAvailable !== "boolean") {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitionerAvailable", schemaPath: "#/properties/appointments/items/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                    return false;
                                                  }
                                                  var valid2 = _errs57 === errors;
                                                } else {
                                                  var valid2 = true;
                                                }
                                                if (valid2) {
                                                  if (data1.bookingConfirmedAt !== void 0) {
                                                    let data26 = data1.bookingConfirmedAt;
                                                    const _errs59 = errors;
                                                    if (!(typeof data26 == "number" && (!(data26 % 1) && !isNaN(data26)) && isFinite(data26)) && data26 !== null) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                      return false;
                                                    }
                                                    if (errors === _errs59) {
                                                      if (typeof data26 == "number" && isFinite(data26)) {
                                                        if (data26 > 9007199254740991 || isNaN(data26)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                          return false;
                                                        } else {
                                                          if (data26 < 1 || isNaN(data26)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    }
                                                    var valid2 = _errs59 === errors;
                                                  } else {
                                                    var valid2 = true;
                                                  }
                                                  if (valid2) {
                                                    if (data1.cancellation !== void 0) {
                                                      let data27 = data1.cancellation;
                                                      const _errs62 = errors;
                                                      if (errors === _errs62) {
                                                        if (data27 && typeof data27 == "object" && !Array.isArray(data27)) {
                                                          let missing4;
                                                          if (data27.reason === void 0 && (missing4 = "reason") || data27.at === void 0 && (missing4 = "at") || data27.phoneFollowUpRequired === void 0 && (missing4 = "phoneFollowUpRequired")) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation", schemaPath: "#/properties/appointments/items/properties/cancellation/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                            return false;
                                                          } else {
                                                            const _errs64 = errors;
                                                            for (const key4 in data27) {
                                                              if (!(key4 === "reason" || key4 === "at" || key4 === "phoneFollowUpRequired")) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation", schemaPath: "#/properties/appointments/items/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                                                return false;
                                                                break;
                                                              }
                                                            }
                                                            if (_errs64 === errors) {
                                                              if (data27.reason !== void 0) {
                                                                let data28 = data27.reason;
                                                                const _errs65 = errors;
                                                                if (typeof data28 !== "string") {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                  return false;
                                                                }
                                                                if (!(data28 === "clinic_rejected" || data28 === "slot_reassigned")) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                                  return false;
                                                                }
                                                                var valid7 = _errs65 === errors;
                                                              } else {
                                                                var valid7 = true;
                                                              }
                                                              if (valid7) {
                                                                if (data27.at !== void 0) {
                                                                  let data29 = data27.at;
                                                                  const _errs67 = errors;
                                                                  if (!(typeof data29 == "number" && (!(data29 % 1) && !isNaN(data29)) && isFinite(data29))) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/at", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                    return false;
                                                                  }
                                                                  if (errors === _errs67) {
                                                                    if (typeof data29 == "number" && isFinite(data29)) {
                                                                      if (data29 > 9007199254740991 || isNaN(data29)) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/at", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                        return false;
                                                                      } else {
                                                                        if (data29 < 1 || isNaN(data29)) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/at", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                  var valid7 = _errs67 === errors;
                                                                } else {
                                                                  var valid7 = true;
                                                                }
                                                                if (valid7) {
                                                                  if (data27.phoneFollowUpRequired !== void 0) {
                                                                    const _errs69 = errors;
                                                                    if (typeof data27.phoneFollowUpRequired !== "boolean") {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                      return false;
                                                                    }
                                                                    var valid7 = _errs69 === errors;
                                                                  } else {
                                                                    var valid7 = true;
                                                                  }
                                                                }
                                                              }
                                                            }
                                                          }
                                                        } else {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation", schemaPath: "#/properties/appointments/items/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid2 = _errs62 === errors;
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
                    if (!pattern6.test(data31)) {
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
  patient_appointment_page_default as default,
  validate
};
