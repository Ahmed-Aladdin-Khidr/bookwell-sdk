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

// office-appointment-page.mjs
var validate = validate10;
var office_appointment_page_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["appointments", "nextAfter"], "properties": { "appointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["id", "clinicId", "slotId", "source", "contact", "practitioner", "startsAt", "endsAt", "timezone", "status", "bookingConfirmedAt", "checkedInAt", "canManageConsultation"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "source": { "type": "string", "enum": ["office", "walk_in"] }, "contact": { "type": "object", "additionalProperties": false, "required": ["name", "phone"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100, "pattern": "\\S" }, "phone": { "type": "string", "minLength": 8, "maxLength": 16, "pattern": "^\\+[1-9][0-9]{6,14}$", "description": "Private clinic contact, never AI context or analytics. No SMS ownership verification in early access." } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "timezone": { "type": "string", "maxLength": 64 }, "status": { "type": "string", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "checkedInAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true }, "canManageConsultation": { "type": "boolean" }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } }, "description": "Private clinic-owned office/walk-in record. It is not a Firebase user, a patient-owned appointment or a public queue entry." } }, "nextAfter": { "type": "string", "nullable": true, "maxLength": 128, "pattern": "^[A-Za-z0-9_-]+$" } } };
var func2 = Object.prototype.hasOwnProperty;
var func3 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("\\S", "u");
var pattern3 = new RegExp("^\\+[1-9][0-9]{6,14}$", "u");
var pattern4 = new RegExp("^[A-Za-z0-9_-]+$", "u");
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
                        if (data1.id === void 0 && (missing1 = "id") || data1.clinicId === void 0 && (missing1 = "clinicId") || data1.slotId === void 0 && (missing1 = "slotId") || data1.source === void 0 && (missing1 = "source") || data1.contact === void 0 && (missing1 = "contact") || data1.practitioner === void 0 && (missing1 = "practitioner") || data1.startsAt === void 0 && (missing1 = "startsAt") || data1.endsAt === void 0 && (missing1 = "endsAt") || data1.timezone === void 0 && (missing1 = "timezone") || data1.status === void 0 && (missing1 = "status") || data1.bookingConfirmedAt === void 0 && (missing1 = "bookingConfirmedAt") || data1.checkedInAt === void 0 && (missing1 = "checkedInAt") || data1.canManageConsultation === void 0 && (missing1 = "canManageConsultation")) {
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
                              if (data1.clinicId !== void 0) {
                                let data3 = data1.clinicId;
                                const _errs9 = errors;
                                if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinicId", schemaPath: "#/properties/appointments/items/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                  return false;
                                }
                                if (errors === _errs9) {
                                  if (typeof data3 == "number" && isFinite(data3)) {
                                    if (data3 > 9007199254740991 || isNaN(data3)) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinicId", schemaPath: "#/properties/appointments/items/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                      return false;
                                    } else {
                                      if (data3 < 1 || isNaN(data3)) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/clinicId", schemaPath: "#/properties/appointments/items/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                        return false;
                                      }
                                    }
                                  }
                                }
                                var valid2 = _errs9 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.slotId !== void 0) {
                                  let data4 = data1.slotId;
                                  const _errs11 = errors;
                                  if (errors === _errs11) {
                                    if (typeof data4 === "string") {
                                      if (!pattern0.test(data4)) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/slotId", schemaPath: "#/properties/appointments/items/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/slotId", schemaPath: "#/properties/appointments/items/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs11 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.source !== void 0) {
                                    let data5 = data1.source;
                                    const _errs13 = errors;
                                    if (typeof data5 !== "string") {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/source", schemaPath: "#/properties/appointments/items/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                    if (!(data5 === "office" || data5 === "walk_in")) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/source", schemaPath: "#/properties/appointments/items/properties/source/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.source.enum }, message: "must be equal to one of the allowed values" }];
                                      return false;
                                    }
                                    var valid2 = _errs13 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.contact !== void 0) {
                                      let data6 = data1.contact;
                                      const _errs15 = errors;
                                      if (errors === _errs15) {
                                        if (data6 && typeof data6 == "object" && !Array.isArray(data6)) {
                                          let missing2;
                                          if (data6.name === void 0 && (missing2 = "name") || data6.phone === void 0 && (missing2 = "phone")) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact", schemaPath: "#/properties/appointments/items/properties/contact/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                            return false;
                                          } else {
                                            const _errs17 = errors;
                                            for (const key2 in data6) {
                                              if (!(key2 === "name" || key2 === "phone")) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact", schemaPath: "#/properties/appointments/items/properties/contact/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                                return false;
                                                break;
                                              }
                                            }
                                            if (_errs17 === errors) {
                                              if (data6.name !== void 0) {
                                                let data7 = data6.name;
                                                const _errs18 = errors;
                                                if (errors === _errs18) {
                                                  if (typeof data7 === "string") {
                                                    if (func3(data7) > 100) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact/name", schemaPath: "#/properties/appointments/items/properties/contact/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                      return false;
                                                    } else {
                                                      if (func3(data7) < 1) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact/name", schemaPath: "#/properties/appointments/items/properties/contact/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                        return false;
                                                      } else {
                                                        if (!pattern2.test(data7)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact/name", schemaPath: "#/properties/appointments/items/properties/contact/properties/name/pattern", keyword: "pattern", params: { pattern: "\\S" }, message: 'must match pattern "\\S"' }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact/name", schemaPath: "#/properties/appointments/items/properties/contact/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid3 = _errs18 === errors;
                                              } else {
                                                var valid3 = true;
                                              }
                                              if (valid3) {
                                                if (data6.phone !== void 0) {
                                                  let data8 = data6.phone;
                                                  const _errs20 = errors;
                                                  if (errors === _errs20) {
                                                    if (typeof data8 === "string") {
                                                      if (func3(data8) > 16) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact/phone", schemaPath: "#/properties/appointments/items/properties/contact/properties/phone/maxLength", keyword: "maxLength", params: { limit: 16 }, message: "must NOT have more than 16 characters" }];
                                                        return false;
                                                      } else {
                                                        if (func3(data8) < 8) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact/phone", schemaPath: "#/properties/appointments/items/properties/contact/properties/phone/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                                          return false;
                                                        } else {
                                                          if (!pattern3.test(data8)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact/phone", schemaPath: "#/properties/appointments/items/properties/contact/properties/phone/pattern", keyword: "pattern", params: { pattern: "^\\+[1-9][0-9]{6,14}$" }, message: 'must match pattern "^\\+[1-9][0-9]{6,14}$"' }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact/phone", schemaPath: "#/properties/appointments/items/properties/contact/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid3 = _errs20 === errors;
                                                } else {
                                                  var valid3 = true;
                                                }
                                              }
                                            }
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/contact", schemaPath: "#/properties/appointments/items/properties/contact/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                          return false;
                                        }
                                      }
                                      var valid2 = _errs15 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.practitioner !== void 0) {
                                        let data9 = data1.practitioner;
                                        const _errs22 = errors;
                                        if (errors === _errs22) {
                                          if (data9 && typeof data9 == "object" && !Array.isArray(data9)) {
                                            let missing3;
                                            if (data9.publicName === void 0 && (missing3 = "publicName") || data9.publicNameAr === void 0 && (missing3 = "publicNameAr")) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner", schemaPath: "#/properties/appointments/items/properties/practitioner/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                              return false;
                                            } else {
                                              const _errs24 = errors;
                                              for (const key3 in data9) {
                                                if (!(key3 === "publicName" || key3 === "publicNameAr")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner", schemaPath: "#/properties/appointments/items/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                                  return false;
                                                  break;
                                                }
                                              }
                                              if (_errs24 === errors) {
                                                if (data9.publicName !== void 0) {
                                                  let data10 = data9.publicName;
                                                  const _errs25 = errors;
                                                  if (errors === _errs25) {
                                                    if (typeof data10 === "string") {
                                                      if (func3(data10) > 100) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                        return false;
                                                      } else {
                                                        if (func3(data10) < 2) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                          return false;
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid4 = _errs25 === errors;
                                                } else {
                                                  var valid4 = true;
                                                }
                                                if (valid4) {
                                                  if (data9.publicNameAr !== void 0) {
                                                    let data11 = data9.publicNameAr;
                                                    const _errs27 = errors;
                                                    if (errors === _errs27) {
                                                      if (typeof data11 === "string") {
                                                        if (func3(data11) > 100) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                          return false;
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid4 = _errs27 === errors;
                                                  } else {
                                                    var valid4 = true;
                                                  }
                                                }
                                              }
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/practitioner", schemaPath: "#/properties/appointments/items/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                          }
                                        }
                                        var valid2 = _errs22 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                      if (valid2) {
                                        if (data1.startsAt !== void 0) {
                                          let data12 = data1.startsAt;
                                          const _errs29 = errors;
                                          if (!(typeof data12 == "number" && (!(data12 % 1) && !isNaN(data12)) && isFinite(data12))) {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/startsAt", schemaPath: "#/properties/appointments/items/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                            return false;
                                          }
                                          if (errors === _errs29) {
                                            if (typeof data12 == "number" && isFinite(data12)) {
                                              if (data12 > 9007199254740991 || isNaN(data12)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/startsAt", schemaPath: "#/properties/appointments/items/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                return false;
                                              } else {
                                                if (data12 < 1 || isNaN(data12)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/startsAt", schemaPath: "#/properties/appointments/items/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                  return false;
                                                }
                                              }
                                            }
                                          }
                                          var valid2 = _errs29 === errors;
                                        } else {
                                          var valid2 = true;
                                        }
                                        if (valid2) {
                                          if (data1.endsAt !== void 0) {
                                            let data13 = data1.endsAt;
                                            const _errs31 = errors;
                                            if (!(typeof data13 == "number" && (!(data13 % 1) && !isNaN(data13)) && isFinite(data13))) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/endsAt", schemaPath: "#/properties/appointments/items/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                              return false;
                                            }
                                            if (errors === _errs31) {
                                              if (typeof data13 == "number" && isFinite(data13)) {
                                                if (data13 > 9007199254740991 || isNaN(data13)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/endsAt", schemaPath: "#/properties/appointments/items/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                  return false;
                                                } else {
                                                  if (data13 < 1 || isNaN(data13)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/endsAt", schemaPath: "#/properties/appointments/items/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            var valid2 = _errs31 === errors;
                                          } else {
                                            var valid2 = true;
                                          }
                                          if (valid2) {
                                            if (data1.timezone !== void 0) {
                                              let data14 = data1.timezone;
                                              const _errs33 = errors;
                                              if (errors === _errs33) {
                                                if (typeof data14 === "string") {
                                                  if (func3(data14) > 64) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/timezone", schemaPath: "#/properties/appointments/items/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                                                    return false;
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/timezone", schemaPath: "#/properties/appointments/items/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid2 = _errs33 === errors;
                                            } else {
                                              var valid2 = true;
                                            }
                                            if (valid2) {
                                              if (data1.status !== void 0) {
                                                let data15 = data1.status;
                                                const _errs35 = errors;
                                                if (typeof data15 !== "string") {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/status", schemaPath: "#/properties/appointments/items/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                                if (!(data15 === "scheduled" || data15 === "checked_in" || data15 === "in_consultation" || data15 === "completed" || data15 === "cancelled" || data15 === "no_show")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/status", schemaPath: "#/properties/appointments/items/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                                  return false;
                                                }
                                                var valid2 = _errs35 === errors;
                                              } else {
                                                var valid2 = true;
                                              }
                                              if (valid2) {
                                                if (data1.bookingConfirmedAt !== void 0) {
                                                  let data16 = data1.bookingConfirmedAt;
                                                  const _errs37 = errors;
                                                  if (!(typeof data16 == "number" && (!(data16 % 1) && !isNaN(data16)) && isFinite(data16)) && data16 !== null) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                    return false;
                                                  }
                                                  if (errors === _errs37) {
                                                    if (typeof data16 == "number" && isFinite(data16)) {
                                                      if (data16 > 9007199254740991 || isNaN(data16)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                        return false;
                                                      } else {
                                                        if (data16 < 1 || isNaN(data16)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  }
                                                  var valid2 = _errs37 === errors;
                                                } else {
                                                  var valid2 = true;
                                                }
                                                if (valid2) {
                                                  if (data1.checkedInAt !== void 0) {
                                                    let data17 = data1.checkedInAt;
                                                    const _errs40 = errors;
                                                    if (!(typeof data17 == "number" && (!(data17 % 1) && !isNaN(data17)) && isFinite(data17)) && data17 !== null) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/checkedInAt", schemaPath: "#/properties/appointments/items/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                      return false;
                                                    }
                                                    if (errors === _errs40) {
                                                      if (typeof data17 == "number" && isFinite(data17)) {
                                                        if (data17 > 9007199254740991 || isNaN(data17)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/checkedInAt", schemaPath: "#/properties/appointments/items/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                          return false;
                                                        } else {
                                                          if (data17 < 1 || isNaN(data17)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/checkedInAt", schemaPath: "#/properties/appointments/items/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    }
                                                    var valid2 = _errs40 === errors;
                                                  } else {
                                                    var valid2 = true;
                                                  }
                                                  if (valid2) {
                                                    if (data1.queueRank !== void 0) {
                                                      let data18 = data1.queueRank;
                                                      const _errs43 = errors;
                                                      if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18)) && data18 !== null) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs43) {
                                                        if (typeof data18 == "number" && isFinite(data18)) {
                                                          if (data18 > 9007199254740991 || isNaN(data18)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                            return false;
                                                          } else {
                                                            if (data18 < -9007199254740991 || isNaN(data18)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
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
                                                      if (data1.canManageConsultation !== void 0) {
                                                        const _errs46 = errors;
                                                        if (typeof data1.canManageConsultation !== "boolean") {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canManageConsultation", schemaPath: "#/properties/appointments/items/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                          return false;
                                                        }
                                                        var valid2 = _errs46 === errors;
                                                      } else {
                                                        var valid2 = true;
                                                      }
                                                      if (valid2) {
                                                        if (data1.cancellation !== void 0) {
                                                          let data20 = data1.cancellation;
                                                          const _errs48 = errors;
                                                          if (errors === _errs48) {
                                                            if (data20 && typeof data20 == "object" && !Array.isArray(data20)) {
                                                              let missing4;
                                                              if (data20.reason === void 0 && (missing4 = "reason") || data20.at === void 0 && (missing4 = "at") || data20.phoneFollowUpRequired === void 0 && (missing4 = "phoneFollowUpRequired")) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation", schemaPath: "#/properties/appointments/items/properties/cancellation/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                                return false;
                                                              } else {
                                                                const _errs50 = errors;
                                                                for (const key4 in data20) {
                                                                  if (!(key4 === "reason" || key4 === "at" || key4 === "phoneFollowUpRequired")) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation", schemaPath: "#/properties/appointments/items/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                                                    return false;
                                                                    break;
                                                                  }
                                                                }
                                                                if (_errs50 === errors) {
                                                                  if (data20.reason !== void 0) {
                                                                    let data21 = data20.reason;
                                                                    const _errs51 = errors;
                                                                    if (typeof data21 !== "string") {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                      return false;
                                                                    }
                                                                    if (!(data21 === "clinic_rejected" || data21 === "slot_reassigned")) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                                      return false;
                                                                    }
                                                                    var valid5 = _errs51 === errors;
                                                                  } else {
                                                                    var valid5 = true;
                                                                  }
                                                                  if (valid5) {
                                                                    if (data20.at !== void 0) {
                                                                      let data22 = data20.at;
                                                                      const _errs53 = errors;
                                                                      if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22))) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/at", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                        return false;
                                                                      }
                                                                      if (errors === _errs53) {
                                                                        if (typeof data22 == "number" && isFinite(data22)) {
                                                                          if (data22 > 9007199254740991 || isNaN(data22)) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/at", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                            return false;
                                                                          } else {
                                                                            if (data22 < 1 || isNaN(data22)) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/at", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                              return false;
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                      var valid5 = _errs53 === errors;
                                                                    } else {
                                                                      var valid5 = true;
                                                                    }
                                                                    if (valid5) {
                                                                      if (data20.phoneFollowUpRequired !== void 0) {
                                                                        const _errs55 = errors;
                                                                        if (typeof data20.phoneFollowUpRequired !== "boolean") {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/appointments/items/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                          return false;
                                                                        }
                                                                        var valid5 = _errs55 === errors;
                                                                      } else {
                                                                        var valid5 = true;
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
                                                          var valid2 = _errs48 === errors;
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
              let data24 = data.nextAfter;
              const _errs57 = errors;
              if (typeof data24 !== "string" && data24 !== null) {
                validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
              if (errors === _errs57) {
                if (typeof data24 === "string") {
                  if (func3(data24) > 128) {
                    validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/maxLength", keyword: "maxLength", params: { limit: 128 }, message: "must NOT have more than 128 characters" }];
                    return false;
                  } else {
                    if (!pattern4.test(data24)) {
                      validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs57 === errors;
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
  office_appointment_page_default as default,
  validate
};
