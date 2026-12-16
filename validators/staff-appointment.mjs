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
var schema11 = { "type": "object", "additionalProperties": false, "required": ["appointment", "patient"], "properties": { "appointment": { "type": "object", "additionalProperties": false, "required": ["id", "slotId", "clinic", "practitioner", "startsAt", "endsAt", "kind", "status", "practitionerAvailable"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinic": { "type": "object", "additionalProperties": false, "description": "Deliberate public contact/location snapshot at booking, never the private workspace/account profile.", "required": ["clinicId", "slug", "name", "nameAr", "location", "locationAr", "publicPhone", "publicEmail", "timezone"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "pattern": "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, "timezone": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "status": { "type": "string", "description": "New booking requests create pending_approval and reserve their slot. Owner or office-assistant approval creates scheduled; rejection creates rejected and releases the slot. Historical scheduled appointments remain approved. Physical arrival and consultation transitions require approval.", "enum": ["pending_approval", "scheduled", "rejected", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "arrivalRequestedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First patient arrival request; optional for pre-arrival API compatibility." }, "checkedInAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First staff-confirmed physical arrival; optional for pre-arrival API compatibility." }, "practitionerAvailable": { "type": "boolean", "description": "Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared." } } }, "patient": { "type": "object", "additionalProperties": false, "required": ["name", "email", "phone"], "properties": { "name": { "type": "string", "maxLength": 100 }, "email": { "type": "string", "minLength": 3, "maxLength": 254, "pattern": "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, "phone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" } } }, "canApproveBooking": { "type": "boolean", "description": "Current owner or office-assistant permission for a pending request. Missing means false; the server always rechecks before deciding." }, "canManageConsultation": { "type": "boolean", "description": "Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions." } } };
var func2 = Object.prototype.hasOwnProperty;
var func4 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
var pattern3 = new RegExp("^[0-9+() .-]*$", "u");
var pattern4 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
var pattern5 = new RegExp("^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$", "u");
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
          if (!(key0 === "appointment" || key0 === "patient" || key0 === "canApproveBooking" || key0 === "canManageConsultation")) {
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
                                                if (data3.publicEmail !== void 0) {
                                                  let data11 = data3.publicEmail;
                                                  const _errs26 = errors;
                                                  if (errors === _errs26) {
                                                    if (typeof data11 === "string") {
                                                      if (func4(data11) > 254) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointment/properties/clinic/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                        return false;
                                                      } else {
                                                        if (!pattern4.test(data11)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointment/properties/clinic/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                          return false;
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointment/properties/clinic/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid2 = _errs26 === errors;
                                                } else {
                                                  var valid2 = true;
                                                }
                                                if (valid2) {
                                                  if (data3.timezone !== void 0) {
                                                    let data12 = data3.timezone;
                                                    const _errs28 = errors;
                                                    if (errors === _errs28) {
                                                      if (typeof data12 === "string") {
                                                        if (func4(data12) > 100) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/timezone", schemaPath: "#/properties/appointment/properties/clinic/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                          return false;
                                                        } else {
                                                          if (func4(data12) < 1) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/timezone", schemaPath: "#/properties/appointment/properties/clinic/properties/timezone/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                            return false;
                                                          }
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointment/clinic/timezone", schemaPath: "#/properties/appointment/properties/clinic/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid2 = _errs28 === errors;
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
                            let data13 = data0.practitioner;
                            const _errs30 = errors;
                            if (errors === _errs30) {
                              if (data13 && typeof data13 == "object" && !Array.isArray(data13)) {
                                let missing3;
                                if (data13.publicName === void 0 && (missing3 = "publicName") || data13.publicNameAr === void 0 && (missing3 = "publicNameAr")) {
                                  validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner", schemaPath: "#/properties/appointment/properties/practitioner/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                  return false;
                                } else {
                                  const _errs32 = errors;
                                  for (const key3 in data13) {
                                    if (!(key3 === "publicName" || key3 === "publicNameAr")) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner", schemaPath: "#/properties/appointment/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                      return false;
                                      break;
                                    }
                                  }
                                  if (_errs32 === errors) {
                                    if (data13.publicName !== void 0) {
                                      let data14 = data13.publicName;
                                      const _errs33 = errors;
                                      if (errors === _errs33) {
                                        if (typeof data14 === "string") {
                                          if (func4(data14) > 100) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                            return false;
                                          } else {
                                            if (func4(data14) < 2) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                              return false;
                                            }
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid3 = _errs33 === errors;
                                    } else {
                                      var valid3 = true;
                                    }
                                    if (valid3) {
                                      if (data13.publicNameAr !== void 0) {
                                        let data15 = data13.publicNameAr;
                                        const _errs35 = errors;
                                        if (errors === _errs35) {
                                          if (typeof data15 === "string") {
                                            if (func4(data15) > 100) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                              return false;
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointment/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid3 = _errs35 === errors;
                                      } else {
                                        var valid3 = true;
                                      }
                                    }
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/appointment/practitioner", schemaPath: "#/properties/appointment/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                return false;
                              }
                            }
                            var valid1 = _errs30 === errors;
                          } else {
                            var valid1 = true;
                          }
                          if (valid1) {
                            if (data0.startsAt !== void 0) {
                              let data16 = data0.startsAt;
                              const _errs37 = errors;
                              if (!(typeof data16 == "number" && (!(data16 % 1) && !isNaN(data16)) && isFinite(data16))) {
                                validate10.errors = [{ instancePath: instancePath + "/appointment/startsAt", schemaPath: "#/properties/appointment/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (errors === _errs37) {
                                if (typeof data16 == "number" && isFinite(data16)) {
                                  if (data16 > 9007199254740991 || isNaN(data16)) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointment/startsAt", schemaPath: "#/properties/appointment/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                    return false;
                                  } else {
                                    if (data16 < 1 || isNaN(data16)) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/startsAt", schemaPath: "#/properties/appointment/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                      return false;
                                    }
                                  }
                                }
                              }
                              var valid1 = _errs37 === errors;
                            } else {
                              var valid1 = true;
                            }
                            if (valid1) {
                              if (data0.endsAt !== void 0) {
                                let data17 = data0.endsAt;
                                const _errs39 = errors;
                                if (!(typeof data17 == "number" && (!(data17 % 1) && !isNaN(data17)) && isFinite(data17))) {
                                  validate10.errors = [{ instancePath: instancePath + "/appointment/endsAt", schemaPath: "#/properties/appointment/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                  return false;
                                }
                                if (errors === _errs39) {
                                  if (typeof data17 == "number" && isFinite(data17)) {
                                    if (data17 > 9007199254740991 || isNaN(data17)) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/endsAt", schemaPath: "#/properties/appointment/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                      return false;
                                    } else {
                                      if (data17 < 1 || isNaN(data17)) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointment/endsAt", schemaPath: "#/properties/appointment/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                        return false;
                                      }
                                    }
                                  }
                                }
                                var valid1 = _errs39 === errors;
                              } else {
                                var valid1 = true;
                              }
                              if (valid1) {
                                if (data0.kind !== void 0) {
                                  let data18 = data0.kind;
                                  const _errs41 = errors;
                                  if (typeof data18 !== "string") {
                                    validate10.errors = [{ instancePath: instancePath + "/appointment/kind", schemaPath: "#/properties/appointment/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                  if (!(data18 === "clinic" || data18 === "video")) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointment/kind", schemaPath: "#/properties/appointment/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointment.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                    return false;
                                  }
                                  var valid1 = _errs41 === errors;
                                } else {
                                  var valid1 = true;
                                }
                                if (valid1) {
                                  if (data0.status !== void 0) {
                                    let data19 = data0.status;
                                    const _errs43 = errors;
                                    if (typeof data19 !== "string") {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/status", schemaPath: "#/properties/appointment/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                    if (!(data19 === "pending_approval" || data19 === "scheduled" || data19 === "rejected" || data19 === "checked_in" || data19 === "in_consultation" || data19 === "completed" || data19 === "cancelled" || data19 === "no_show")) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointment/status", schemaPath: "#/properties/appointment/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointment.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                      return false;
                                    }
                                    var valid1 = _errs43 === errors;
                                  } else {
                                    var valid1 = true;
                                  }
                                  if (valid1) {
                                    if (data0.arrivalRequestedAt !== void 0) {
                                      let data20 = data0.arrivalRequestedAt;
                                      const _errs45 = errors;
                                      if (!(typeof data20 == "number" && (!(data20 % 1) && !isNaN(data20)) && isFinite(data20)) && data20 !== null) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointment/properties/arrivalRequestedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                        return false;
                                      }
                                      if (errors === _errs45) {
                                        if (typeof data20 == "number" && isFinite(data20)) {
                                          if (data20 > 9007199254740991 || isNaN(data20)) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointment/properties/arrivalRequestedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                            return false;
                                          } else {
                                            if (data20 < 1 || isNaN(data20)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointment/properties/arrivalRequestedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                              return false;
                                            }
                                          }
                                        }
                                      }
                                      var valid1 = _errs45 === errors;
                                    } else {
                                      var valid1 = true;
                                    }
                                    if (valid1) {
                                      if (data0.checkedInAt !== void 0) {
                                        let data21 = data0.checkedInAt;
                                        const _errs48 = errors;
                                        if (!(typeof data21 == "number" && (!(data21 % 1) && !isNaN(data21)) && isFinite(data21)) && data21 !== null) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointment/checkedInAt", schemaPath: "#/properties/appointment/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                          return false;
                                        }
                                        if (errors === _errs48) {
                                          if (typeof data21 == "number" && isFinite(data21)) {
                                            if (data21 > 9007199254740991 || isNaN(data21)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointment/checkedInAt", schemaPath: "#/properties/appointment/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                              return false;
                                            } else {
                                              if (data21 < 1 || isNaN(data21)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointment/checkedInAt", schemaPath: "#/properties/appointment/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                        var valid1 = _errs48 === errors;
                                      } else {
                                        var valid1 = true;
                                      }
                                      if (valid1) {
                                        if (data0.practitionerAvailable !== void 0) {
                                          const _errs51 = errors;
                                          if (typeof data0.practitionerAvailable !== "boolean") {
                                            validate10.errors = [{ instancePath: instancePath + "/appointment/practitionerAvailable", schemaPath: "#/properties/appointment/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                            return false;
                                          }
                                          var valid1 = _errs51 === errors;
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
              let data23 = data.patient;
              const _errs53 = errors;
              if (errors === _errs53) {
                if (data23 && typeof data23 == "object" && !Array.isArray(data23)) {
                  let missing4;
                  if (data23.name === void 0 && (missing4 = "name") || data23.email === void 0 && (missing4 = "email") || data23.phone === void 0 && (missing4 = "phone")) {
                    validate10.errors = [{ instancePath: instancePath + "/patient", schemaPath: "#/properties/patient/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                    return false;
                  } else {
                    const _errs55 = errors;
                    for (const key4 in data23) {
                      if (!(key4 === "name" || key4 === "email" || key4 === "phone")) {
                        validate10.errors = [{ instancePath: instancePath + "/patient", schemaPath: "#/properties/patient/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                        return false;
                        break;
                      }
                    }
                    if (_errs55 === errors) {
                      if (data23.name !== void 0) {
                        let data24 = data23.name;
                        const _errs56 = errors;
                        if (errors === _errs56) {
                          if (typeof data24 === "string") {
                            if (func4(data24) > 100) {
                              validate10.errors = [{ instancePath: instancePath + "/patient/name", schemaPath: "#/properties/patient/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                              return false;
                            }
                          } else {
                            validate10.errors = [{ instancePath: instancePath + "/patient/name", schemaPath: "#/properties/patient/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                          }
                        }
                        var valid4 = _errs56 === errors;
                      } else {
                        var valid4 = true;
                      }
                      if (valid4) {
                        if (data23.email !== void 0) {
                          let data25 = data23.email;
                          const _errs58 = errors;
                          if (errors === _errs58) {
                            if (typeof data25 === "string") {
                              if (func4(data25) > 254) {
                                validate10.errors = [{ instancePath: instancePath + "/patient/email", schemaPath: "#/properties/patient/properties/email/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                return false;
                              } else {
                                if (func4(data25) < 3) {
                                  validate10.errors = [{ instancePath: instancePath + "/patient/email", schemaPath: "#/properties/patient/properties/email/minLength", keyword: "minLength", params: { limit: 3 }, message: "must NOT have fewer than 3 characters" }];
                                  return false;
                                } else {
                                  if (!pattern5.test(data25)) {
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
                          var valid4 = _errs58 === errors;
                        } else {
                          var valid4 = true;
                        }
                        if (valid4) {
                          if (data23.phone !== void 0) {
                            let data26 = data23.phone;
                            const _errs60 = errors;
                            if (errors === _errs60) {
                              if (typeof data26 === "string") {
                                if (func4(data26) > 30) {
                                  validate10.errors = [{ instancePath: instancePath + "/patient/phone", schemaPath: "#/properties/patient/properties/phone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                  return false;
                                } else {
                                  if (!pattern3.test(data26)) {
                                    validate10.errors = [{ instancePath: instancePath + "/patient/phone", schemaPath: "#/properties/patient/properties/phone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                    return false;
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/patient/phone", schemaPath: "#/properties/patient/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                            }
                            var valid4 = _errs60 === errors;
                          } else {
                            var valid4 = true;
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
              var valid0 = _errs53 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.canApproveBooking !== void 0) {
                const _errs62 = errors;
                if (typeof data.canApproveBooking !== "boolean") {
                  validate10.errors = [{ instancePath: instancePath + "/canApproveBooking", schemaPath: "#/properties/canApproveBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                  return false;
                }
                var valid0 = _errs62 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.canManageConsultation !== void 0) {
                  const _errs64 = errors;
                  if (typeof data.canManageConsultation !== "boolean") {
                    validate10.errors = [{ instancePath: instancePath + "/canManageConsultation", schemaPath: "#/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                    return false;
                  }
                  var valid0 = _errs64 === errors;
                } else {
                  var valid0 = true;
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
