// Generated from spec/openapi.yaml. Do not edit.
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// ../bookwell-sdk-push-pr/node_modules/ajv/dist/runtime/ucs2length.js
var require_ucs2length = __commonJS({
  "../bookwell-sdk-push-pr/node_modules/ajv/dist/runtime/ucs2length.js"(exports) {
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

// directory-update.mjs
var validate = validate10;
var directory_update_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["published"], "properties": { "published": { "type": "boolean" }, "profile": { "type": "object", "additionalProperties": false, "required": ["name", "nameAr", "specialty", "specialtyAr", "location", "locationAr", "description", "descriptionAr", "publicPhone", "publicEmail"], "properties": { "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "specialty": { "type": "string", "minLength": 2, "maxLength": 80 }, "specialtyAr": { "type": "string", "maxLength": 80 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "description": { "type": "string", "maxLength": 1200 }, "descriptionAr": { "type": "string", "maxLength": 1200 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" } } }, "confirmPublic": { "type": "boolean", "enum": [true] } } };
var func2 = Object.prototype.hasOwnProperty;
var func3 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9+() .-]*$", "u");
var pattern1 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.published === void 0 && (missing0 = "published")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "published" || key0 === "profile" || key0 === "confirmPublic")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.published !== void 0) {
            const _errs2 = errors;
            if (typeof data.published !== "boolean") {
              validate10.errors = [{ instancePath: instancePath + "/published", schemaPath: "#/properties/published/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
              return false;
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.profile !== void 0) {
              let data1 = data.profile;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
                  let missing1;
                  if (data1.name === void 0 && (missing1 = "name") || data1.nameAr === void 0 && (missing1 = "nameAr") || data1.specialty === void 0 && (missing1 = "specialty") || data1.specialtyAr === void 0 && (missing1 = "specialtyAr") || data1.location === void 0 && (missing1 = "location") || data1.locationAr === void 0 && (missing1 = "locationAr") || data1.description === void 0 && (missing1 = "description") || data1.descriptionAr === void 0 && (missing1 = "descriptionAr") || data1.publicPhone === void 0 && (missing1 = "publicPhone") || data1.publicEmail === void 0 && (missing1 = "publicEmail")) {
                    validate10.errors = [{ instancePath: instancePath + "/profile", schemaPath: "#/properties/profile/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                    return false;
                  } else {
                    const _errs6 = errors;
                    for (const key1 in data1) {
                      if (!func2.call(schema11.properties.profile.properties, key1)) {
                        validate10.errors = [{ instancePath: instancePath + "/profile", schemaPath: "#/properties/profile/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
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
                            if (func3(data2) > 100) {
                              validate10.errors = [{ instancePath: instancePath + "/profile/name", schemaPath: "#/properties/profile/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                              return false;
                            } else {
                              if (func3(data2) < 2) {
                                validate10.errors = [{ instancePath: instancePath + "/profile/name", schemaPath: "#/properties/profile/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                return false;
                              }
                            }
                          } else {
                            validate10.errors = [{ instancePath: instancePath + "/profile/name", schemaPath: "#/properties/profile/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                          }
                        }
                        var valid1 = _errs7 === errors;
                      } else {
                        var valid1 = true;
                      }
                      if (valid1) {
                        if (data1.nameAr !== void 0) {
                          let data3 = data1.nameAr;
                          const _errs9 = errors;
                          if (errors === _errs9) {
                            if (typeof data3 === "string") {
                              if (func3(data3) > 100) {
                                validate10.errors = [{ instancePath: instancePath + "/profile/nameAr", schemaPath: "#/properties/profile/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                return false;
                              }
                            } else {
                              validate10.errors = [{ instancePath: instancePath + "/profile/nameAr", schemaPath: "#/properties/profile/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                              return false;
                            }
                          }
                          var valid1 = _errs9 === errors;
                        } else {
                          var valid1 = true;
                        }
                        if (valid1) {
                          if (data1.specialty !== void 0) {
                            let data4 = data1.specialty;
                            const _errs11 = errors;
                            if (errors === _errs11) {
                              if (typeof data4 === "string") {
                                if (func3(data4) > 80) {
                                  validate10.errors = [{ instancePath: instancePath + "/profile/specialty", schemaPath: "#/properties/profile/properties/specialty/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                  return false;
                                } else {
                                  if (func3(data4) < 2) {
                                    validate10.errors = [{ instancePath: instancePath + "/profile/specialty", schemaPath: "#/properties/profile/properties/specialty/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                    return false;
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/profile/specialty", schemaPath: "#/properties/profile/properties/specialty/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                            }
                            var valid1 = _errs11 === errors;
                          } else {
                            var valid1 = true;
                          }
                          if (valid1) {
                            if (data1.specialtyAr !== void 0) {
                              let data5 = data1.specialtyAr;
                              const _errs13 = errors;
                              if (errors === _errs13) {
                                if (typeof data5 === "string") {
                                  if (func3(data5) > 80) {
                                    validate10.errors = [{ instancePath: instancePath + "/profile/specialtyAr", schemaPath: "#/properties/profile/properties/specialtyAr/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                    return false;
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/profile/specialtyAr", schemaPath: "#/properties/profile/properties/specialtyAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid1 = _errs13 === errors;
                            } else {
                              var valid1 = true;
                            }
                            if (valid1) {
                              if (data1.location !== void 0) {
                                let data6 = data1.location;
                                const _errs15 = errors;
                                if (errors === _errs15) {
                                  if (typeof data6 === "string") {
                                    if (func3(data6) > 160) {
                                      validate10.errors = [{ instancePath: instancePath + "/profile/location", schemaPath: "#/properties/profile/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                      return false;
                                    } else {
                                      if (func3(data6) < 2) {
                                        validate10.errors = [{ instancePath: instancePath + "/profile/location", schemaPath: "#/properties/profile/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                        return false;
                                      }
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/profile/location", schemaPath: "#/properties/profile/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid1 = _errs15 === errors;
                              } else {
                                var valid1 = true;
                              }
                              if (valid1) {
                                if (data1.locationAr !== void 0) {
                                  let data7 = data1.locationAr;
                                  const _errs17 = errors;
                                  if (errors === _errs17) {
                                    if (typeof data7 === "string") {
                                      if (func3(data7) > 160) {
                                        validate10.errors = [{ instancePath: instancePath + "/profile/locationAr", schemaPath: "#/properties/profile/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/profile/locationAr", schemaPath: "#/properties/profile/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid1 = _errs17 === errors;
                                } else {
                                  var valid1 = true;
                                }
                                if (valid1) {
                                  if (data1.description !== void 0) {
                                    let data8 = data1.description;
                                    const _errs19 = errors;
                                    if (errors === _errs19) {
                                      if (typeof data8 === "string") {
                                        if (func3(data8) > 1200) {
                                          validate10.errors = [{ instancePath: instancePath + "/profile/description", schemaPath: "#/properties/profile/properties/description/maxLength", keyword: "maxLength", params: { limit: 1200 }, message: "must NOT have more than 1200 characters" }];
                                          return false;
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/profile/description", schemaPath: "#/properties/profile/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                    }
                                    var valid1 = _errs19 === errors;
                                  } else {
                                    var valid1 = true;
                                  }
                                  if (valid1) {
                                    if (data1.descriptionAr !== void 0) {
                                      let data9 = data1.descriptionAr;
                                      const _errs21 = errors;
                                      if (errors === _errs21) {
                                        if (typeof data9 === "string") {
                                          if (func3(data9) > 1200) {
                                            validate10.errors = [{ instancePath: instancePath + "/profile/descriptionAr", schemaPath: "#/properties/profile/properties/descriptionAr/maxLength", keyword: "maxLength", params: { limit: 1200 }, message: "must NOT have more than 1200 characters" }];
                                            return false;
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/profile/descriptionAr", schemaPath: "#/properties/profile/properties/descriptionAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid1 = _errs21 === errors;
                                    } else {
                                      var valid1 = true;
                                    }
                                    if (valid1) {
                                      if (data1.publicPhone !== void 0) {
                                        let data10 = data1.publicPhone;
                                        const _errs23 = errors;
                                        if (errors === _errs23) {
                                          if (typeof data10 === "string") {
                                            if (func3(data10) > 30) {
                                              validate10.errors = [{ instancePath: instancePath + "/profile/publicPhone", schemaPath: "#/properties/profile/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                              return false;
                                            } else {
                                              if (!pattern0.test(data10)) {
                                                validate10.errors = [{ instancePath: instancePath + "/profile/publicPhone", schemaPath: "#/properties/profile/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                return false;
                                              }
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/profile/publicPhone", schemaPath: "#/properties/profile/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid1 = _errs23 === errors;
                                      } else {
                                        var valid1 = true;
                                      }
                                      if (valid1) {
                                        if (data1.publicEmail !== void 0) {
                                          let data11 = data1.publicEmail;
                                          const _errs25 = errors;
                                          if (errors === _errs25) {
                                            if (typeof data11 === "string") {
                                              if (func3(data11) > 254) {
                                                validate10.errors = [{ instancePath: instancePath + "/profile/publicEmail", schemaPath: "#/properties/profile/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                return false;
                                              } else {
                                                if (!pattern1.test(data11)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/profile/publicEmail", schemaPath: "#/properties/profile/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                  return false;
                                                }
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/profile/publicEmail", schemaPath: "#/properties/profile/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid1 = _errs25 === errors;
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
                  validate10.errors = [{ instancePath: instancePath + "/profile", schemaPath: "#/properties/profile/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.confirmPublic !== void 0) {
                let data12 = data.confirmPublic;
                const _errs27 = errors;
                if (typeof data12 !== "boolean") {
                  validate10.errors = [{ instancePath: instancePath + "/confirmPublic", schemaPath: "#/properties/confirmPublic/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                  return false;
                }
                if (!(data12 === true)) {
                  validate10.errors = [{ instancePath: instancePath + "/confirmPublic", schemaPath: "#/properties/confirmPublic/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmPublic.enum }, message: "must be equal to one of the allowed values" }];
                  return false;
                }
                var valid0 = _errs27 === errors;
              } else {
                var valid0 = true;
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
  directory_update_default as default,
  validate
};
