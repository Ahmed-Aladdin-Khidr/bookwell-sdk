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

// patient-appointment.mjs
var validate = validate10;
var patient_appointment_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["id", "slotId", "clinic", "practitioner", "startsAt", "endsAt", "kind", "status", "practitionerAvailable"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinic": { "type": "object", "additionalProperties": false, "description": "Deliberate public contact/location snapshot at booking, never the private workspace/account profile.", "required": ["clinicId", "slug", "name", "nameAr", "location", "locationAr", "publicPhone", "publicEmail", "timezone"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "pattern": "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "additionalPublicPhones": { "type": "array", "maxItems": 4, "uniqueItems": true, "description": "Optional additional owner-published clinic numbers. The legacy publicPhone stays the primary number; absent means unchanged on older profile writes.", "items": { "type": "string", "minLength": 1, "maxLength": 30, "pattern": "^(?=.*[0-9])[0-9+() .-]+$" } }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, "timezone": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "status": { "type": "string", "description": "Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged.", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "arrivalRequestedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First patient arrival request; optional for pre-arrival API compatibility." }, "checkedInAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First staff-confirmed physical arrival; optional for pre-arrival API compatibility." }, "practitionerAvailable": { "type": "boolean", "description": "Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared." }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First clinic booking confirmation, distinct from physical arrival. Missing/null means reserved without recorded clinic confirmation." }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } } };
var func2 = Object.prototype.hasOwnProperty;
var func4 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
var pattern3 = new RegExp("^[0-9+() .-]*$", "u");
var pattern4 = new RegExp("^(?=.*[0-9])[0-9+() .-]+$", "u");
var pattern5 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.id === void 0 && (missing0 = "id") || data.slotId === void 0 && (missing0 = "slotId") || data.clinic === void 0 && (missing0 = "clinic") || data.practitioner === void 0 && (missing0 = "practitioner") || data.startsAt === void 0 && (missing0 = "startsAt") || data.endsAt === void 0 && (missing0 = "endsAt") || data.kind === void 0 && (missing0 = "kind") || data.status === void 0 && (missing0 = "status") || data.practitionerAvailable === void 0 && (missing0 = "practitionerAvailable")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!func2.call(schema11.properties, key0)) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.id !== void 0) {
            let data0 = data.id;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (typeof data0 === "string") {
                if (!pattern0.test(data0)) {
                  validate10.errors = [{ instancePath: instancePath + "/id", schemaPath: "#/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                  return false;
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.slotId !== void 0) {
              let data1 = data.slotId;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (!pattern0.test(data1)) {
                    validate10.errors = [{ instancePath: instancePath + "/slotId", schemaPath: "#/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                    return false;
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/slotId", schemaPath: "#/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.clinic !== void 0) {
                let data2 = data.clinic;
                const _errs6 = errors;
                if (errors === _errs6) {
                  if (data2 && typeof data2 == "object" && !Array.isArray(data2)) {
                    let missing1;
                    if (data2.clinicId === void 0 && (missing1 = "clinicId") || data2.slug === void 0 && (missing1 = "slug") || data2.name === void 0 && (missing1 = "name") || data2.nameAr === void 0 && (missing1 = "nameAr") || data2.location === void 0 && (missing1 = "location") || data2.locationAr === void 0 && (missing1 = "locationAr") || data2.publicPhone === void 0 && (missing1 = "publicPhone") || data2.publicEmail === void 0 && (missing1 = "publicEmail") || data2.timezone === void 0 && (missing1 = "timezone")) {
                      validate10.errors = [{ instancePath: instancePath + "/clinic", schemaPath: "#/properties/clinic/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                      return false;
                    } else {
                      const _errs8 = errors;
                      for (const key1 in data2) {
                        if (!func2.call(schema11.properties.clinic.properties, key1)) {
                          validate10.errors = [{ instancePath: instancePath + "/clinic", schemaPath: "#/properties/clinic/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                          return false;
                          break;
                        }
                      }
                      if (_errs8 === errors) {
                        if (data2.clinicId !== void 0) {
                          let data3 = data2.clinicId;
                          const _errs9 = errors;
                          if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
                            validate10.errors = [{ instancePath: instancePath + "/clinic/clinicId", schemaPath: "#/properties/clinic/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                            return false;
                          }
                          if (errors === _errs9) {
                            if (typeof data3 == "number" && isFinite(data3)) {
                              if (data3 > 9007199254740991 || isNaN(data3)) {
                                validate10.errors = [{ instancePath: instancePath + "/clinic/clinicId", schemaPath: "#/properties/clinic/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                return false;
                              } else {
                                if (data3 < 1 || isNaN(data3)) {
                                  validate10.errors = [{ instancePath: instancePath + "/clinic/clinicId", schemaPath: "#/properties/clinic/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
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
                          if (data2.slug !== void 0) {
                            let data4 = data2.slug;
                            const _errs11 = errors;
                            if (errors === _errs11) {
                              if (typeof data4 === "string") {
                                if (!pattern2.test(data4)) {
                                  validate10.errors = [{ instancePath: instancePath + "/clinic/slug", schemaPath: "#/properties/clinic/properties/slug/pattern", keyword: "pattern", params: { pattern: "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, message: 'must match pattern "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"' }];
                                  return false;
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/clinic/slug", schemaPath: "#/properties/clinic/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                            }
                            var valid1 = _errs11 === errors;
                          } else {
                            var valid1 = true;
                          }
                          if (valid1) {
                            if (data2.name !== void 0) {
                              let data5 = data2.name;
                              const _errs13 = errors;
                              if (errors === _errs13) {
                                if (typeof data5 === "string") {
                                  if (func4(data5) > 100) {
                                    validate10.errors = [{ instancePath: instancePath + "/clinic/name", schemaPath: "#/properties/clinic/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                    return false;
                                  } else {
                                    if (func4(data5) < 2) {
                                      validate10.errors = [{ instancePath: instancePath + "/clinic/name", schemaPath: "#/properties/clinic/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                      return false;
                                    }
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/clinic/name", schemaPath: "#/properties/clinic/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid1 = _errs13 === errors;
                            } else {
                              var valid1 = true;
                            }
                            if (valid1) {
                              if (data2.nameAr !== void 0) {
                                let data6 = data2.nameAr;
                                const _errs15 = errors;
                                if (errors === _errs15) {
                                  if (typeof data6 === "string") {
                                    if (func4(data6) > 100) {
                                      validate10.errors = [{ instancePath: instancePath + "/clinic/nameAr", schemaPath: "#/properties/clinic/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                      return false;
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/clinic/nameAr", schemaPath: "#/properties/clinic/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid1 = _errs15 === errors;
                              } else {
                                var valid1 = true;
                              }
                              if (valid1) {
                                if (data2.location !== void 0) {
                                  let data7 = data2.location;
                                  const _errs17 = errors;
                                  if (errors === _errs17) {
                                    if (typeof data7 === "string") {
                                      if (func4(data7) > 160) {
                                        validate10.errors = [{ instancePath: instancePath + "/clinic/location", schemaPath: "#/properties/clinic/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                        return false;
                                      } else {
                                        if (func4(data7) < 2) {
                                          validate10.errors = [{ instancePath: instancePath + "/clinic/location", schemaPath: "#/properties/clinic/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                          return false;
                                        }
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/clinic/location", schemaPath: "#/properties/clinic/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid1 = _errs17 === errors;
                                } else {
                                  var valid1 = true;
                                }
                                if (valid1) {
                                  if (data2.locationAr !== void 0) {
                                    let data8 = data2.locationAr;
                                    const _errs19 = errors;
                                    if (errors === _errs19) {
                                      if (typeof data8 === "string") {
                                        if (func4(data8) > 160) {
                                          validate10.errors = [{ instancePath: instancePath + "/clinic/locationAr", schemaPath: "#/properties/clinic/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                          return false;
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/clinic/locationAr", schemaPath: "#/properties/clinic/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                    }
                                    var valid1 = _errs19 === errors;
                                  } else {
                                    var valid1 = true;
                                  }
                                  if (valid1) {
                                    if (data2.publicPhone !== void 0) {
                                      let data9 = data2.publicPhone;
                                      const _errs21 = errors;
                                      if (errors === _errs21) {
                                        if (typeof data9 === "string") {
                                          if (func4(data9) > 30) {
                                            validate10.errors = [{ instancePath: instancePath + "/clinic/publicPhone", schemaPath: "#/properties/clinic/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                            return false;
                                          } else {
                                            if (!pattern3.test(data9)) {
                                              validate10.errors = [{ instancePath: instancePath + "/clinic/publicPhone", schemaPath: "#/properties/clinic/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                              return false;
                                            }
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/clinic/publicPhone", schemaPath: "#/properties/clinic/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid1 = _errs21 === errors;
                                    } else {
                                      var valid1 = true;
                                    }
                                    if (valid1) {
                                      if (data2.additionalPublicPhones !== void 0) {
                                        let data10 = data2.additionalPublicPhones;
                                        const _errs23 = errors;
                                        if (errors === _errs23) {
                                          if (Array.isArray(data10)) {
                                            if (data10.length > 4) {
                                              validate10.errors = [{ instancePath: instancePath + "/clinic/additionalPublicPhones", schemaPath: "#/properties/clinic/properties/additionalPublicPhones/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                              return false;
                                            } else {
                                              var valid2 = true;
                                              const len0 = data10.length;
                                              for (let i0 = 0; i0 < len0; i0++) {
                                                let data11 = data10[i0];
                                                const _errs25 = errors;
                                                if (errors === _errs25) {
                                                  if (typeof data11 === "string") {
                                                    if (func4(data11) > 30) {
                                                      validate10.errors = [{ instancePath: instancePath + "/clinic/additionalPublicPhones/" + i0, schemaPath: "#/properties/clinic/properties/additionalPublicPhones/items/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                      return false;
                                                    } else {
                                                      if (func4(data11) < 1) {
                                                        validate10.errors = [{ instancePath: instancePath + "/clinic/additionalPublicPhones/" + i0, schemaPath: "#/properties/clinic/properties/additionalPublicPhones/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                        return false;
                                                      } else {
                                                        if (!pattern4.test(data11)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/clinic/additionalPublicPhones/" + i0, schemaPath: "#/properties/clinic/properties/additionalPublicPhones/items/pattern", keyword: "pattern", params: { pattern: "^(?=.*[0-9])[0-9+() .-]+$" }, message: 'must match pattern "^(?=.*[0-9])[0-9+() .-]+$"' }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/clinic/additionalPublicPhones/" + i0, schemaPath: "#/properties/clinic/properties/additionalPublicPhones/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid2 = _errs25 === errors;
                                                if (!valid2) {
                                                  break;
                                                }
                                              }
                                              if (valid2) {
                                                let i1 = data10.length;
                                                let j0;
                                                if (i1 > 1) {
                                                  const indices0 = {};
                                                  for (; i1--; ) {
                                                    let item0 = data10[i1];
                                                    if (typeof item0 !== "string") {
                                                      continue;
                                                    }
                                                    if (typeof indices0[item0] == "number") {
                                                      j0 = indices0[item0];
                                                      validate10.errors = [{ instancePath: instancePath + "/clinic/additionalPublicPhones", schemaPath: "#/properties/clinic/properties/additionalPublicPhones/uniqueItems", keyword: "uniqueItems", params: { i: i1, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)" }];
                                                      return false;
                                                      break;
                                                    }
                                                    indices0[item0] = i1;
                                                  }
                                                }
                                              }
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/clinic/additionalPublicPhones", schemaPath: "#/properties/clinic/properties/additionalPublicPhones/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                            return false;
                                          }
                                        }
                                        var valid1 = _errs23 === errors;
                                      } else {
                                        var valid1 = true;
                                      }
                                      if (valid1) {
                                        if (data2.publicEmail !== void 0) {
                                          let data12 = data2.publicEmail;
                                          const _errs27 = errors;
                                          if (errors === _errs27) {
                                            if (typeof data12 === "string") {
                                              if (func4(data12) > 254) {
                                                validate10.errors = [{ instancePath: instancePath + "/clinic/publicEmail", schemaPath: "#/properties/clinic/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                return false;
                                              } else {
                                                if (!pattern5.test(data12)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/clinic/publicEmail", schemaPath: "#/properties/clinic/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                  return false;
                                                }
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/clinic/publicEmail", schemaPath: "#/properties/clinic/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid1 = _errs27 === errors;
                                        } else {
                                          var valid1 = true;
                                        }
                                        if (valid1) {
                                          if (data2.timezone !== void 0) {
                                            let data13 = data2.timezone;
                                            const _errs29 = errors;
                                            if (errors === _errs29) {
                                              if (typeof data13 === "string") {
                                                if (func4(data13) > 100) {
                                                  validate10.errors = [{ instancePath: instancePath + "/clinic/timezone", schemaPath: "#/properties/clinic/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                  return false;
                                                } else {
                                                  if (func4(data13) < 1) {
                                                    validate10.errors = [{ instancePath: instancePath + "/clinic/timezone", schemaPath: "#/properties/clinic/properties/timezone/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                    return false;
                                                  }
                                                }
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/clinic/timezone", schemaPath: "#/properties/clinic/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                            }
                                            var valid1 = _errs29 === errors;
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
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/clinic", schemaPath: "#/properties/clinic/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                    return false;
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.practitioner !== void 0) {
                  let data14 = data.practitioner;
                  const _errs31 = errors;
                  if (errors === _errs31) {
                    if (data14 && typeof data14 == "object" && !Array.isArray(data14)) {
                      let missing2;
                      if (data14.publicName === void 0 && (missing2 = "publicName") || data14.publicNameAr === void 0 && (missing2 = "publicNameAr")) {
                        validate10.errors = [{ instancePath: instancePath + "/practitioner", schemaPath: "#/properties/practitioner/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                        return false;
                      } else {
                        const _errs33 = errors;
                        for (const key2 in data14) {
                          if (!(key2 === "publicName" || key2 === "publicNameAr")) {
                            validate10.errors = [{ instancePath: instancePath + "/practitioner", schemaPath: "#/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                            return false;
                            break;
                          }
                        }
                        if (_errs33 === errors) {
                          if (data14.publicName !== void 0) {
                            let data15 = data14.publicName;
                            const _errs34 = errors;
                            if (errors === _errs34) {
                              if (typeof data15 === "string") {
                                if (func4(data15) > 100) {
                                  validate10.errors = [{ instancePath: instancePath + "/practitioner/publicName", schemaPath: "#/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                  return false;
                                } else {
                                  if (func4(data15) < 2) {
                                    validate10.errors = [{ instancePath: instancePath + "/practitioner/publicName", schemaPath: "#/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                    return false;
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/practitioner/publicName", schemaPath: "#/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                            }
                            var valid4 = _errs34 === errors;
                          } else {
                            var valid4 = true;
                          }
                          if (valid4) {
                            if (data14.publicNameAr !== void 0) {
                              let data16 = data14.publicNameAr;
                              const _errs36 = errors;
                              if (errors === _errs36) {
                                if (typeof data16 === "string") {
                                  if (func4(data16) > 100) {
                                    validate10.errors = [{ instancePath: instancePath + "/practitioner/publicNameAr", schemaPath: "#/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                    return false;
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/practitioner/publicNameAr", schemaPath: "#/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid4 = _errs36 === errors;
                            } else {
                              var valid4 = true;
                            }
                          }
                        }
                      }
                    } else {
                      validate10.errors = [{ instancePath: instancePath + "/practitioner", schemaPath: "#/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                      return false;
                    }
                  }
                  var valid0 = _errs31 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.startsAt !== void 0) {
                    let data17 = data.startsAt;
                    const _errs38 = errors;
                    if (!(typeof data17 == "number" && (!(data17 % 1) && !isNaN(data17)) && isFinite(data17))) {
                      validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (errors === _errs38) {
                      if (typeof data17 == "number" && isFinite(data17)) {
                        if (data17 > 9007199254740991 || isNaN(data17)) {
                          validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                          return false;
                        } else {
                          if (data17 < 1 || isNaN(data17)) {
                            validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                            return false;
                          }
                        }
                      }
                    }
                    var valid0 = _errs38 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.endsAt !== void 0) {
                      let data18 = data.endsAt;
                      const _errs40 = errors;
                      if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18))) {
                        validate10.errors = [{ instancePath: instancePath + "/endsAt", schemaPath: "#/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                        return false;
                      }
                      if (errors === _errs40) {
                        if (typeof data18 == "number" && isFinite(data18)) {
                          if (data18 > 9007199254740991 || isNaN(data18)) {
                            validate10.errors = [{ instancePath: instancePath + "/endsAt", schemaPath: "#/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                            return false;
                          } else {
                            if (data18 < 1 || isNaN(data18)) {
                              validate10.errors = [{ instancePath: instancePath + "/endsAt", schemaPath: "#/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                              return false;
                            }
                          }
                        }
                      }
                      var valid0 = _errs40 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.kind !== void 0) {
                        let data19 = data.kind;
                        const _errs42 = errors;
                        if (typeof data19 !== "string") {
                          validate10.errors = [{ instancePath: instancePath + "/kind", schemaPath: "#/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                          return false;
                        }
                        if (!(data19 === "clinic" || data19 === "video")) {
                          validate10.errors = [{ instancePath: instancePath + "/kind", schemaPath: "#/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                          return false;
                        }
                        var valid0 = _errs42 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.status !== void 0) {
                          let data20 = data.status;
                          const _errs44 = errors;
                          if (typeof data20 !== "string") {
                            validate10.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                          }
                          if (!(data20 === "scheduled" || data20 === "checked_in" || data20 === "in_consultation" || data20 === "completed" || data20 === "cancelled" || data20 === "no_show")) {
                            validate10.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                            return false;
                          }
                          var valid0 = _errs44 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (data.arrivalRequestedAt !== void 0) {
                            let data21 = data.arrivalRequestedAt;
                            const _errs46 = errors;
                            if (!(typeof data21 == "number" && (!(data21 % 1) && !isNaN(data21)) && isFinite(data21)) && data21 !== null) {
                              validate10.errors = [{ instancePath: instancePath + "/arrivalRequestedAt", schemaPath: "#/properties/arrivalRequestedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                              return false;
                            }
                            if (errors === _errs46) {
                              if (typeof data21 == "number" && isFinite(data21)) {
                                if (data21 > 9007199254740991 || isNaN(data21)) {
                                  validate10.errors = [{ instancePath: instancePath + "/arrivalRequestedAt", schemaPath: "#/properties/arrivalRequestedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                  return false;
                                } else {
                                  if (data21 < 1 || isNaN(data21)) {
                                    validate10.errors = [{ instancePath: instancePath + "/arrivalRequestedAt", schemaPath: "#/properties/arrivalRequestedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                    return false;
                                  }
                                }
                              }
                            }
                            var valid0 = _errs46 === errors;
                          } else {
                            var valid0 = true;
                          }
                          if (valid0) {
                            if (data.checkedInAt !== void 0) {
                              let data22 = data.checkedInAt;
                              const _errs49 = errors;
                              if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22)) && data22 !== null) {
                                validate10.errors = [{ instancePath: instancePath + "/checkedInAt", schemaPath: "#/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (errors === _errs49) {
                                if (typeof data22 == "number" && isFinite(data22)) {
                                  if (data22 > 9007199254740991 || isNaN(data22)) {
                                    validate10.errors = [{ instancePath: instancePath + "/checkedInAt", schemaPath: "#/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                    return false;
                                  } else {
                                    if (data22 < 1 || isNaN(data22)) {
                                      validate10.errors = [{ instancePath: instancePath + "/checkedInAt", schemaPath: "#/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                      return false;
                                    }
                                  }
                                }
                              }
                              var valid0 = _errs49 === errors;
                            } else {
                              var valid0 = true;
                            }
                            if (valid0) {
                              if (data.practitionerAvailable !== void 0) {
                                const _errs52 = errors;
                                if (typeof data.practitionerAvailable !== "boolean") {
                                  validate10.errors = [{ instancePath: instancePath + "/practitionerAvailable", schemaPath: "#/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                  return false;
                                }
                                var valid0 = _errs52 === errors;
                              } else {
                                var valid0 = true;
                              }
                              if (valid0) {
                                if (data.bookingConfirmedAt !== void 0) {
                                  let data24 = data.bookingConfirmedAt;
                                  const _errs54 = errors;
                                  if (!(typeof data24 == "number" && (!(data24 % 1) && !isNaN(data24)) && isFinite(data24)) && data24 !== null) {
                                    validate10.errors = [{ instancePath: instancePath + "/bookingConfirmedAt", schemaPath: "#/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                    return false;
                                  }
                                  if (errors === _errs54) {
                                    if (typeof data24 == "number" && isFinite(data24)) {
                                      if (data24 > 9007199254740991 || isNaN(data24)) {
                                        validate10.errors = [{ instancePath: instancePath + "/bookingConfirmedAt", schemaPath: "#/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                        return false;
                                      } else {
                                        if (data24 < 1 || isNaN(data24)) {
                                          validate10.errors = [{ instancePath: instancePath + "/bookingConfirmedAt", schemaPath: "#/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                          return false;
                                        }
                                      }
                                    }
                                  }
                                  var valid0 = _errs54 === errors;
                                } else {
                                  var valid0 = true;
                                }
                                if (valid0) {
                                  if (data.cancellation !== void 0) {
                                    let data25 = data.cancellation;
                                    const _errs57 = errors;
                                    if (errors === _errs57) {
                                      if (data25 && typeof data25 == "object" && !Array.isArray(data25)) {
                                        let missing3;
                                        if (data25.reason === void 0 && (missing3 = "reason") || data25.at === void 0 && (missing3 = "at") || data25.phoneFollowUpRequired === void 0 && (missing3 = "phoneFollowUpRequired")) {
                                          validate10.errors = [{ instancePath: instancePath + "/cancellation", schemaPath: "#/properties/cancellation/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                          return false;
                                        } else {
                                          const _errs59 = errors;
                                          for (const key3 in data25) {
                                            if (!(key3 === "reason" || key3 === "at" || key3 === "phoneFollowUpRequired")) {
                                              validate10.errors = [{ instancePath: instancePath + "/cancellation", schemaPath: "#/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                              return false;
                                              break;
                                            }
                                          }
                                          if (_errs59 === errors) {
                                            if (data25.reason !== void 0) {
                                              let data26 = data25.reason;
                                              const _errs60 = errors;
                                              if (typeof data26 !== "string") {
                                                validate10.errors = [{ instancePath: instancePath + "/cancellation/reason", schemaPath: "#/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                              if (!(data26 === "clinic_rejected" || data26 === "slot_reassigned")) {
                                                validate10.errors = [{ instancePath: instancePath + "/cancellation/reason", schemaPath: "#/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                return false;
                                              }
                                              var valid5 = _errs60 === errors;
                                            } else {
                                              var valid5 = true;
                                            }
                                            if (valid5) {
                                              if (data25.at !== void 0) {
                                                let data27 = data25.at;
                                                const _errs62 = errors;
                                                if (!(typeof data27 == "number" && (!(data27 % 1) && !isNaN(data27)) && isFinite(data27))) {
                                                  validate10.errors = [{ instancePath: instancePath + "/cancellation/at", schemaPath: "#/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                  return false;
                                                }
                                                if (errors === _errs62) {
                                                  if (typeof data27 == "number" && isFinite(data27)) {
                                                    if (data27 > 9007199254740991 || isNaN(data27)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/cancellation/at", schemaPath: "#/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                      return false;
                                                    } else {
                                                      if (data27 < 1 || isNaN(data27)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/cancellation/at", schemaPath: "#/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                        return false;
                                                      }
                                                    }
                                                  }
                                                }
                                                var valid5 = _errs62 === errors;
                                              } else {
                                                var valid5 = true;
                                              }
                                              if (valid5) {
                                                if (data25.phoneFollowUpRequired !== void 0) {
                                                  const _errs64 = errors;
                                                  if (typeof data25.phoneFollowUpRequired !== "boolean") {
                                                    validate10.errors = [{ instancePath: instancePath + "/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                    return false;
                                                  }
                                                  var valid5 = _errs64 === errors;
                                                } else {
                                                  var valid5 = true;
                                                }
                                              }
                                            }
                                          }
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/cancellation", schemaPath: "#/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                        return false;
                                      }
                                    }
                                    var valid0 = _errs57 === errors;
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
  patient_appointment_default as default,
  validate
};
