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

// office-appointment.mjs
var validate = validate10;
var office_appointment_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["id", "clinicId", "slotId", "source", "contact", "practitioner", "startsAt", "endsAt", "timezone", "status", "bookingConfirmedAt", "checkedInAt", "canManageConsultation"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "source": { "type": "string", "enum": ["office", "walk_in"] }, "contact": { "type": "object", "additionalProperties": false, "required": ["name", "phone"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100, "pattern": "\\S" }, "phone": { "type": "string", "minLength": 8, "maxLength": 16, "pattern": "^\\+[1-9][0-9]{6,14}$", "description": "Private clinic contact, never AI context or analytics. No SMS ownership verification in early access." } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "timezone": { "type": "string", "maxLength": 64 }, "status": { "type": "string", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "checkedInAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true }, "canManageConsultation": { "type": "boolean" }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } }, "description": "Private clinic-owned office/walk-in record. It is not a Firebase user, a patient-owned appointment or a public queue entry." };
var func2 = Object.prototype.hasOwnProperty;
var func3 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("\\S", "u");
var pattern3 = new RegExp("^\\+[1-9][0-9]{6,14}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.id === void 0 && (missing0 = "id") || data.clinicId === void 0 && (missing0 = "clinicId") || data.slotId === void 0 && (missing0 = "slotId") || data.source === void 0 && (missing0 = "source") || data.contact === void 0 && (missing0 = "contact") || data.practitioner === void 0 && (missing0 = "practitioner") || data.startsAt === void 0 && (missing0 = "startsAt") || data.endsAt === void 0 && (missing0 = "endsAt") || data.timezone === void 0 && (missing0 = "timezone") || data.status === void 0 && (missing0 = "status") || data.bookingConfirmedAt === void 0 && (missing0 = "bookingConfirmedAt") || data.checkedInAt === void 0 && (missing0 = "checkedInAt") || data.canManageConsultation === void 0 && (missing0 = "canManageConsultation")) {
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
            if (data.clinicId !== void 0) {
              let data1 = data.clinicId;
              const _errs4 = errors;
              if (!(typeof data1 == "number" && (!(data1 % 1) && !isNaN(data1)) && isFinite(data1))) {
                validate10.errors = [{ instancePath: instancePath + "/clinicId", schemaPath: "#/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs4) {
                if (typeof data1 == "number" && isFinite(data1)) {
                  if (data1 > 9007199254740991 || isNaN(data1)) {
                    validate10.errors = [{ instancePath: instancePath + "/clinicId", schemaPath: "#/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data1 < 1 || isNaN(data1)) {
                      validate10.errors = [{ instancePath: instancePath + "/clinicId", schemaPath: "#/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.slotId !== void 0) {
                let data2 = data.slotId;
                const _errs6 = errors;
                if (errors === _errs6) {
                  if (typeof data2 === "string") {
                    if (!pattern0.test(data2)) {
                      validate10.errors = [{ instancePath: instancePath + "/slotId", schemaPath: "#/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                      return false;
                    }
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/slotId", schemaPath: "#/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.source !== void 0) {
                  let data3 = data.source;
                  const _errs8 = errors;
                  if (typeof data3 !== "string") {
                    validate10.errors = [{ instancePath: instancePath + "/source", schemaPath: "#/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                  if (!(data3 === "office" || data3 === "walk_in")) {
                    validate10.errors = [{ instancePath: instancePath + "/source", schemaPath: "#/properties/source/enum", keyword: "enum", params: { allowedValues: schema11.properties.source.enum }, message: "must be equal to one of the allowed values" }];
                    return false;
                  }
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.contact !== void 0) {
                    let data4 = data.contact;
                    const _errs10 = errors;
                    if (errors === _errs10) {
                      if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
                        let missing1;
                        if (data4.name === void 0 && (missing1 = "name") || data4.phone === void 0 && (missing1 = "phone")) {
                          validate10.errors = [{ instancePath: instancePath + "/contact", schemaPath: "#/properties/contact/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs12 = errors;
                          for (const key1 in data4) {
                            if (!(key1 === "name" || key1 === "phone")) {
                              validate10.errors = [{ instancePath: instancePath + "/contact", schemaPath: "#/properties/contact/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs12 === errors) {
                            if (data4.name !== void 0) {
                              let data5 = data4.name;
                              const _errs13 = errors;
                              if (errors === _errs13) {
                                if (typeof data5 === "string") {
                                  if (func3(data5) > 100) {
                                    validate10.errors = [{ instancePath: instancePath + "/contact/name", schemaPath: "#/properties/contact/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                    return false;
                                  } else {
                                    if (func3(data5) < 1) {
                                      validate10.errors = [{ instancePath: instancePath + "/contact/name", schemaPath: "#/properties/contact/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                      return false;
                                    } else {
                                      if (!pattern2.test(data5)) {
                                        validate10.errors = [{ instancePath: instancePath + "/contact/name", schemaPath: "#/properties/contact/properties/name/pattern", keyword: "pattern", params: { pattern: "\\S" }, message: 'must match pattern "\\S"' }];
                                        return false;
                                      }
                                    }
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/contact/name", schemaPath: "#/properties/contact/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid1 = _errs13 === errors;
                            } else {
                              var valid1 = true;
                            }
                            if (valid1) {
                              if (data4.phone !== void 0) {
                                let data6 = data4.phone;
                                const _errs15 = errors;
                                if (errors === _errs15) {
                                  if (typeof data6 === "string") {
                                    if (func3(data6) > 16) {
                                      validate10.errors = [{ instancePath: instancePath + "/contact/phone", schemaPath: "#/properties/contact/properties/phone/maxLength", keyword: "maxLength", params: { limit: 16 }, message: "must NOT have more than 16 characters" }];
                                      return false;
                                    } else {
                                      if (func3(data6) < 8) {
                                        validate10.errors = [{ instancePath: instancePath + "/contact/phone", schemaPath: "#/properties/contact/properties/phone/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                        return false;
                                      } else {
                                        if (!pattern3.test(data6)) {
                                          validate10.errors = [{ instancePath: instancePath + "/contact/phone", schemaPath: "#/properties/contact/properties/phone/pattern", keyword: "pattern", params: { pattern: "^\\+[1-9][0-9]{6,14}$" }, message: 'must match pattern "^\\+[1-9][0-9]{6,14}$"' }];
                                          return false;
                                        }
                                      }
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/contact/phone", schemaPath: "#/properties/contact/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid1 = _errs15 === errors;
                              } else {
                                var valid1 = true;
                              }
                            }
                          }
                        }
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/contact", schemaPath: "#/properties/contact/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                        return false;
                      }
                    }
                    var valid0 = _errs10 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.practitioner !== void 0) {
                      let data7 = data.practitioner;
                      const _errs17 = errors;
                      if (errors === _errs17) {
                        if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
                          let missing2;
                          if (data7.publicName === void 0 && (missing2 = "publicName") || data7.publicNameAr === void 0 && (missing2 = "publicNameAr")) {
                            validate10.errors = [{ instancePath: instancePath + "/practitioner", schemaPath: "#/properties/practitioner/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                            return false;
                          } else {
                            const _errs19 = errors;
                            for (const key2 in data7) {
                              if (!(key2 === "publicName" || key2 === "publicNameAr")) {
                                validate10.errors = [{ instancePath: instancePath + "/practitioner", schemaPath: "#/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                return false;
                                break;
                              }
                            }
                            if (_errs19 === errors) {
                              if (data7.publicName !== void 0) {
                                let data8 = data7.publicName;
                                const _errs20 = errors;
                                if (errors === _errs20) {
                                  if (typeof data8 === "string") {
                                    if (func3(data8) > 100) {
                                      validate10.errors = [{ instancePath: instancePath + "/practitioner/publicName", schemaPath: "#/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                      return false;
                                    } else {
                                      if (func3(data8) < 2) {
                                        validate10.errors = [{ instancePath: instancePath + "/practitioner/publicName", schemaPath: "#/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                        return false;
                                      }
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/practitioner/publicName", schemaPath: "#/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid2 = _errs20 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data7.publicNameAr !== void 0) {
                                  let data9 = data7.publicNameAr;
                                  const _errs22 = errors;
                                  if (errors === _errs22) {
                                    if (typeof data9 === "string") {
                                      if (func3(data9) > 100) {
                                        validate10.errors = [{ instancePath: instancePath + "/practitioner/publicNameAr", schemaPath: "#/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/practitioner/publicNameAr", schemaPath: "#/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs22 === errors;
                                } else {
                                  var valid2 = true;
                                }
                              }
                            }
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/practitioner", schemaPath: "#/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                          return false;
                        }
                      }
                      var valid0 = _errs17 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.startsAt !== void 0) {
                        let data10 = data.startsAt;
                        const _errs24 = errors;
                        if (!(typeof data10 == "number" && (!(data10 % 1) && !isNaN(data10)) && isFinite(data10))) {
                          validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                          return false;
                        }
                        if (errors === _errs24) {
                          if (typeof data10 == "number" && isFinite(data10)) {
                            if (data10 > 9007199254740991 || isNaN(data10)) {
                              validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                              return false;
                            } else {
                              if (data10 < 1 || isNaN(data10)) {
                                validate10.errors = [{ instancePath: instancePath + "/startsAt", schemaPath: "#/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                return false;
                              }
                            }
                          }
                        }
                        var valid0 = _errs24 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.endsAt !== void 0) {
                          let data11 = data.endsAt;
                          const _errs26 = errors;
                          if (!(typeof data11 == "number" && (!(data11 % 1) && !isNaN(data11)) && isFinite(data11))) {
                            validate10.errors = [{ instancePath: instancePath + "/endsAt", schemaPath: "#/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                            return false;
                          }
                          if (errors === _errs26) {
                            if (typeof data11 == "number" && isFinite(data11)) {
                              if (data11 > 9007199254740991 || isNaN(data11)) {
                                validate10.errors = [{ instancePath: instancePath + "/endsAt", schemaPath: "#/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                return false;
                              } else {
                                if (data11 < 1 || isNaN(data11)) {
                                  validate10.errors = [{ instancePath: instancePath + "/endsAt", schemaPath: "#/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                  return false;
                                }
                              }
                            }
                          }
                          var valid0 = _errs26 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (data.timezone !== void 0) {
                            let data12 = data.timezone;
                            const _errs28 = errors;
                            if (errors === _errs28) {
                              if (typeof data12 === "string") {
                                if (func3(data12) > 64) {
                                  validate10.errors = [{ instancePath: instancePath + "/timezone", schemaPath: "#/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                                  return false;
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/timezone", schemaPath: "#/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                            }
                            var valid0 = _errs28 === errors;
                          } else {
                            var valid0 = true;
                          }
                          if (valid0) {
                            if (data.status !== void 0) {
                              let data13 = data.status;
                              const _errs30 = errors;
                              if (typeof data13 !== "string") {
                                validate10.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                              if (!(data13 === "scheduled" || data13 === "checked_in" || data13 === "in_consultation" || data13 === "completed" || data13 === "cancelled" || data13 === "no_show")) {
                                validate10.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                return false;
                              }
                              var valid0 = _errs30 === errors;
                            } else {
                              var valid0 = true;
                            }
                            if (valid0) {
                              if (data.bookingConfirmedAt !== void 0) {
                                let data14 = data.bookingConfirmedAt;
                                const _errs32 = errors;
                                if (!(typeof data14 == "number" && (!(data14 % 1) && !isNaN(data14)) && isFinite(data14)) && data14 !== null) {
                                  validate10.errors = [{ instancePath: instancePath + "/bookingConfirmedAt", schemaPath: "#/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                  return false;
                                }
                                if (errors === _errs32) {
                                  if (typeof data14 == "number" && isFinite(data14)) {
                                    if (data14 > 9007199254740991 || isNaN(data14)) {
                                      validate10.errors = [{ instancePath: instancePath + "/bookingConfirmedAt", schemaPath: "#/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                      return false;
                                    } else {
                                      if (data14 < 1 || isNaN(data14)) {
                                        validate10.errors = [{ instancePath: instancePath + "/bookingConfirmedAt", schemaPath: "#/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                        return false;
                                      }
                                    }
                                  }
                                }
                                var valid0 = _errs32 === errors;
                              } else {
                                var valid0 = true;
                              }
                              if (valid0) {
                                if (data.checkedInAt !== void 0) {
                                  let data15 = data.checkedInAt;
                                  const _errs35 = errors;
                                  if (!(typeof data15 == "number" && (!(data15 % 1) && !isNaN(data15)) && isFinite(data15)) && data15 !== null) {
                                    validate10.errors = [{ instancePath: instancePath + "/checkedInAt", schemaPath: "#/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                    return false;
                                  }
                                  if (errors === _errs35) {
                                    if (typeof data15 == "number" && isFinite(data15)) {
                                      if (data15 > 9007199254740991 || isNaN(data15)) {
                                        validate10.errors = [{ instancePath: instancePath + "/checkedInAt", schemaPath: "#/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                        return false;
                                      } else {
                                        if (data15 < 1 || isNaN(data15)) {
                                          validate10.errors = [{ instancePath: instancePath + "/checkedInAt", schemaPath: "#/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                          return false;
                                        }
                                      }
                                    }
                                  }
                                  var valid0 = _errs35 === errors;
                                } else {
                                  var valid0 = true;
                                }
                                if (valid0) {
                                  if (data.queueRank !== void 0) {
                                    let data16 = data.queueRank;
                                    const _errs38 = errors;
                                    if (!(typeof data16 == "number" && (!(data16 % 1) && !isNaN(data16)) && isFinite(data16)) && data16 !== null) {
                                      validate10.errors = [{ instancePath: instancePath + "/queueRank", schemaPath: "#/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                      return false;
                                    }
                                    if (errors === _errs38) {
                                      if (typeof data16 == "number" && isFinite(data16)) {
                                        if (data16 > 9007199254740991 || isNaN(data16)) {
                                          validate10.errors = [{ instancePath: instancePath + "/queueRank", schemaPath: "#/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                          return false;
                                        } else {
                                          if (data16 < -9007199254740991 || isNaN(data16)) {
                                            validate10.errors = [{ instancePath: instancePath + "/queueRank", schemaPath: "#/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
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
                                    if (data.canManageConsultation !== void 0) {
                                      const _errs41 = errors;
                                      if (typeof data.canManageConsultation !== "boolean") {
                                        validate10.errors = [{ instancePath: instancePath + "/canManageConsultation", schemaPath: "#/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                        return false;
                                      }
                                      var valid0 = _errs41 === errors;
                                    } else {
                                      var valid0 = true;
                                    }
                                    if (valid0) {
                                      if (data.cancellation !== void 0) {
                                        let data18 = data.cancellation;
                                        const _errs43 = errors;
                                        if (errors === _errs43) {
                                          if (data18 && typeof data18 == "object" && !Array.isArray(data18)) {
                                            let missing3;
                                            if (data18.reason === void 0 && (missing3 = "reason") || data18.at === void 0 && (missing3 = "at") || data18.phoneFollowUpRequired === void 0 && (missing3 = "phoneFollowUpRequired")) {
                                              validate10.errors = [{ instancePath: instancePath + "/cancellation", schemaPath: "#/properties/cancellation/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                              return false;
                                            } else {
                                              const _errs45 = errors;
                                              for (const key3 in data18) {
                                                if (!(key3 === "reason" || key3 === "at" || key3 === "phoneFollowUpRequired")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/cancellation", schemaPath: "#/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                                  return false;
                                                  break;
                                                }
                                              }
                                              if (_errs45 === errors) {
                                                if (data18.reason !== void 0) {
                                                  let data19 = data18.reason;
                                                  const _errs46 = errors;
                                                  if (typeof data19 !== "string") {
                                                    validate10.errors = [{ instancePath: instancePath + "/cancellation/reason", schemaPath: "#/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                  if (!(data19 === "clinic_rejected" || data19 === "slot_reassigned")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/cancellation/reason", schemaPath: "#/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                    return false;
                                                  }
                                                  var valid3 = _errs46 === errors;
                                                } else {
                                                  var valid3 = true;
                                                }
                                                if (valid3) {
                                                  if (data18.at !== void 0) {
                                                    let data20 = data18.at;
                                                    const _errs48 = errors;
                                                    if (!(typeof data20 == "number" && (!(data20 % 1) && !isNaN(data20)) && isFinite(data20))) {
                                                      validate10.errors = [{ instancePath: instancePath + "/cancellation/at", schemaPath: "#/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                      return false;
                                                    }
                                                    if (errors === _errs48) {
                                                      if (typeof data20 == "number" && isFinite(data20)) {
                                                        if (data20 > 9007199254740991 || isNaN(data20)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/cancellation/at", schemaPath: "#/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                          return false;
                                                        } else {
                                                          if (data20 < 1 || isNaN(data20)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/cancellation/at", schemaPath: "#/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    }
                                                    var valid3 = _errs48 === errors;
                                                  } else {
                                                    var valid3 = true;
                                                  }
                                                  if (valid3) {
                                                    if (data18.phoneFollowUpRequired !== void 0) {
                                                      const _errs50 = errors;
                                                      if (typeof data18.phoneFollowUpRequired !== "boolean") {
                                                        validate10.errors = [{ instancePath: instancePath + "/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                        return false;
                                                      }
                                                      var valid3 = _errs50 === errors;
                                                    } else {
                                                      var valid3 = true;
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
                                        var valid0 = _errs43 === errors;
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
  office_appointment_default as default,
  validate
};
