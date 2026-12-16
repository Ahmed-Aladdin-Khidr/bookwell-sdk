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

// office-appointment-create.mjs
var validate = validate10;
var office_appointment_create_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["slotId", "contact", "confirmBooking", "confirmPresent", "requestId"], "properties": { "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "contact": { "type": "object", "additionalProperties": false, "required": ["name", "phone"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100, "pattern": "\\S" }, "phone": { "type": "string", "minLength": 8, "maxLength": 16, "pattern": "^\\+[1-9][0-9]{6,14}$", "description": "Private clinic contact, never AI context or analytics. No SMS ownership verification in early access." } } }, "confirmBooking": { "type": "boolean" }, "confirmPresent": { "type": "boolean" }, "requestId": { "type": "string", "minLength": 16, "maxLength": 64, "pattern": "^[a-zA-Z0-9_-]+$" }, "replacement": { "type": "object", "additionalProperties": false, "required": ["source", "appointmentId", "confirmReplacement", "confirmPhoneFollowUp"], "properties": { "source": { "type": "string", "enum": ["patient", "office"] }, "appointmentId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "confirmReplacement": { "type": "boolean", "enum": [true] }, "confirmPhoneFollowUp": { "type": "boolean", "enum": [true] } }, "description": "Explicitly replace one unarrived reservation in the same clinic and slot. Never replace a checked-in/in-consultation patient or silently delete the old record." } }, "description": "Owner/office-assistant intake only. A true presence assertion also confirms the appointment. No Firebase account is created for a walk-in; an unverified phone never links to a global account." };
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern1 = new RegExp("\\S", "u");
var pattern2 = new RegExp("^\\+[1-9][0-9]{6,14}$", "u");
var pattern3 = new RegExp("^[a-zA-Z0-9_-]+$", "u");
var func2 = require_ucs2length().default;
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.slotId === void 0 && (missing0 = "slotId") || data.contact === void 0 && (missing0 = "contact") || data.confirmBooking === void 0 && (missing0 = "confirmBooking") || data.confirmPresent === void 0 && (missing0 = "confirmPresent") || data.requestId === void 0 && (missing0 = "requestId")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "slotId" || key0 === "contact" || key0 === "confirmBooking" || key0 === "confirmPresent" || key0 === "requestId" || key0 === "replacement")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.slotId !== void 0) {
            let data0 = data.slotId;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (typeof data0 === "string") {
                if (!pattern0.test(data0)) {
                  validate10.errors = [{ instancePath: instancePath + "/slotId", schemaPath: "#/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                  return false;
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/slotId", schemaPath: "#/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.contact !== void 0) {
              let data1 = data.contact;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
                  let missing1;
                  if (data1.name === void 0 && (missing1 = "name") || data1.phone === void 0 && (missing1 = "phone")) {
                    validate10.errors = [{ instancePath: instancePath + "/contact", schemaPath: "#/properties/contact/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                    return false;
                  } else {
                    const _errs6 = errors;
                    for (const key1 in data1) {
                      if (!(key1 === "name" || key1 === "phone")) {
                        validate10.errors = [{ instancePath: instancePath + "/contact", schemaPath: "#/properties/contact/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                        return false;
                        break;
                      }
                    }
                    if (_errs6 === errors) {
                      if (data1.name !== void 0) {
                        let data2 = data1.name;
                        const _errs7 = errors;
                        if (errors === _errs7) {
                          if (typeof data2 === "string") {
                            if (func2(data2) > 100) {
                              validate10.errors = [{ instancePath: instancePath + "/contact/name", schemaPath: "#/properties/contact/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                              return false;
                            } else {
                              if (func2(data2) < 1) {
                                validate10.errors = [{ instancePath: instancePath + "/contact/name", schemaPath: "#/properties/contact/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                return false;
                              } else {
                                if (!pattern1.test(data2)) {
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
                        var valid1 = _errs7 === errors;
                      } else {
                        var valid1 = true;
                      }
                      if (valid1) {
                        if (data1.phone !== void 0) {
                          let data3 = data1.phone;
                          const _errs9 = errors;
                          if (errors === _errs9) {
                            if (typeof data3 === "string") {
                              if (func2(data3) > 16) {
                                validate10.errors = [{ instancePath: instancePath + "/contact/phone", schemaPath: "#/properties/contact/properties/phone/maxLength", keyword: "maxLength", params: { limit: 16 }, message: "must NOT have more than 16 characters" }];
                                return false;
                              } else {
                                if (func2(data3) < 8) {
                                  validate10.errors = [{ instancePath: instancePath + "/contact/phone", schemaPath: "#/properties/contact/properties/phone/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                  return false;
                                } else {
                                  if (!pattern2.test(data3)) {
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
                          var valid1 = _errs9 === errors;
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
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.confirmBooking !== void 0) {
                const _errs11 = errors;
                if (typeof data.confirmBooking !== "boolean") {
                  validate10.errors = [{ instancePath: instancePath + "/confirmBooking", schemaPath: "#/properties/confirmBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                  return false;
                }
                var valid0 = _errs11 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.confirmPresent !== void 0) {
                  const _errs13 = errors;
                  if (typeof data.confirmPresent !== "boolean") {
                    validate10.errors = [{ instancePath: instancePath + "/confirmPresent", schemaPath: "#/properties/confirmPresent/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                    return false;
                  }
                  var valid0 = _errs13 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.requestId !== void 0) {
                    let data6 = data.requestId;
                    const _errs15 = errors;
                    if (errors === _errs15) {
                      if (typeof data6 === "string") {
                        if (func2(data6) > 64) {
                          validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                          return false;
                        } else {
                          if (func2(data6) < 16) {
                            validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/minLength", keyword: "minLength", params: { limit: 16 }, message: "must NOT have fewer than 16 characters" }];
                            return false;
                          } else {
                            if (!pattern3.test(data6)) {
                              validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/pattern", keyword: "pattern", params: { pattern: "^[a-zA-Z0-9_-]+$" }, message: 'must match pattern "^[a-zA-Z0-9_-]+$"' }];
                              return false;
                            }
                          }
                        }
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/requestId", schemaPath: "#/properties/requestId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                      }
                    }
                    var valid0 = _errs15 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.replacement !== void 0) {
                      let data7 = data.replacement;
                      const _errs17 = errors;
                      if (errors === _errs17) {
                        if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
                          let missing2;
                          if (data7.source === void 0 && (missing2 = "source") || data7.appointmentId === void 0 && (missing2 = "appointmentId") || data7.confirmReplacement === void 0 && (missing2 = "confirmReplacement") || data7.confirmPhoneFollowUp === void 0 && (missing2 = "confirmPhoneFollowUp")) {
                            validate10.errors = [{ instancePath: instancePath + "/replacement", schemaPath: "#/properties/replacement/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                            return false;
                          } else {
                            const _errs19 = errors;
                            for (const key2 in data7) {
                              if (!(key2 === "source" || key2 === "appointmentId" || key2 === "confirmReplacement" || key2 === "confirmPhoneFollowUp")) {
                                validate10.errors = [{ instancePath: instancePath + "/replacement", schemaPath: "#/properties/replacement/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                return false;
                                break;
                              }
                            }
                            if (_errs19 === errors) {
                              if (data7.source !== void 0) {
                                let data8 = data7.source;
                                const _errs20 = errors;
                                if (typeof data8 !== "string") {
                                  validate10.errors = [{ instancePath: instancePath + "/replacement/source", schemaPath: "#/properties/replacement/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                                if (!(data8 === "patient" || data8 === "office")) {
                                  validate10.errors = [{ instancePath: instancePath + "/replacement/source", schemaPath: "#/properties/replacement/properties/source/enum", keyword: "enum", params: { allowedValues: schema11.properties.replacement.properties.source.enum }, message: "must be equal to one of the allowed values" }];
                                  return false;
                                }
                                var valid2 = _errs20 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data7.appointmentId !== void 0) {
                                  let data9 = data7.appointmentId;
                                  const _errs22 = errors;
                                  if (errors === _errs22) {
                                    if (typeof data9 === "string") {
                                      if (!pattern0.test(data9)) {
                                        validate10.errors = [{ instancePath: instancePath + "/replacement/appointmentId", schemaPath: "#/properties/replacement/properties/appointmentId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/replacement/appointmentId", schemaPath: "#/properties/replacement/properties/appointmentId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs22 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data7.confirmReplacement !== void 0) {
                                    let data10 = data7.confirmReplacement;
                                    const _errs24 = errors;
                                    if (typeof data10 !== "boolean") {
                                      validate10.errors = [{ instancePath: instancePath + "/replacement/confirmReplacement", schemaPath: "#/properties/replacement/properties/confirmReplacement/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                      return false;
                                    }
                                    if (!(data10 === true)) {
                                      validate10.errors = [{ instancePath: instancePath + "/replacement/confirmReplacement", schemaPath: "#/properties/replacement/properties/confirmReplacement/enum", keyword: "enum", params: { allowedValues: schema11.properties.replacement.properties.confirmReplacement.enum }, message: "must be equal to one of the allowed values" }];
                                      return false;
                                    }
                                    var valid2 = _errs24 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data7.confirmPhoneFollowUp !== void 0) {
                                      let data11 = data7.confirmPhoneFollowUp;
                                      const _errs26 = errors;
                                      if (typeof data11 !== "boolean") {
                                        validate10.errors = [{ instancePath: instancePath + "/replacement/confirmPhoneFollowUp", schemaPath: "#/properties/replacement/properties/confirmPhoneFollowUp/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                        return false;
                                      }
                                      if (!(data11 === true)) {
                                        validate10.errors = [{ instancePath: instancePath + "/replacement/confirmPhoneFollowUp", schemaPath: "#/properties/replacement/properties/confirmPhoneFollowUp/enum", keyword: "enum", params: { allowedValues: schema11.properties.replacement.properties.confirmPhoneFollowUp.enum }, message: "must be equal to one of the allowed values" }];
                                        return false;
                                      }
                                      var valid2 = _errs26 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/replacement", schemaPath: "#/properties/replacement/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                          return false;
                        }
                      }
                      var valid0 = _errs17 === errors;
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
  office_appointment_create_default as default,
  validate
};
