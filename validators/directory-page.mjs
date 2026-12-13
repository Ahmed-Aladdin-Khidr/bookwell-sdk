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

// directory-page.mjs
var validate = validate10;
var directory_page_default = validate10;
var func2 = require_ucs2length().default;
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.clinics === void 0 && (missing0 = "clinics") || data.nextAfter === void 0 && (missing0 = "nextAfter")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "clinics" || key0 === "nextAfter")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.clinics !== void 0) {
            let data0 = data.clinics;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 50) {
                  validate10.errors = [{ instancePath: instancePath + "/clinics", schemaPath: "#/properties/clinics/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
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
                        if (data1.clinicId === void 0 && (missing1 = "clinicId") || data1.slug === void 0 && (missing1 = "slug") || data1.name === void 0 && (missing1 = "name") || data1.nameAr === void 0 && (missing1 = "nameAr") || data1.specialty === void 0 && (missing1 = "specialty") || data1.specialtyAr === void 0 && (missing1 = "specialtyAr") || data1.location === void 0 && (missing1 = "location") || data1.locationAr === void 0 && (missing1 = "locationAr")) {
                          validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0, schemaPath: "#/properties/clinics/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!(key1 === "clinicId" || key1 === "slug" || key1 === "name" || key1 === "nameAr" || key1 === "specialty" || key1 === "specialtyAr" || key1 === "location" || key1 === "locationAr")) {
                              validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0, schemaPath: "#/properties/clinics/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs6 === errors) {
                            if (data1.clinicId !== void 0) {
                              let data2 = data1.clinicId;
                              const _errs7 = errors;
                              if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                                validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/clinicId", schemaPath: "#/properties/clinics/items/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (errors === _errs7) {
                                if (typeof data2 == "number" && isFinite(data2)) {
                                  if (data2 > 9007199254740991 || isNaN(data2)) {
                                    validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/clinicId", schemaPath: "#/properties/clinics/items/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                    return false;
                                  } else {
                                    if (data2 < 1 || isNaN(data2)) {
                                      validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/clinicId", schemaPath: "#/properties/clinics/items/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                      return false;
                                    }
                                  }
                                }
                              }
                              var valid2 = _errs7 === errors;
                            } else {
                              var valid2 = true;
                            }
                            if (valid2) {
                              if (data1.slug !== void 0) {
                                let data3 = data1.slug;
                                const _errs9 = errors;
                                if (errors === _errs9) {
                                  if (typeof data3 === "string") {
                                    if (func2(data3) > 43) {
                                      validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/slug", schemaPath: "#/properties/clinics/items/properties/slug/maxLength", keyword: "maxLength", params: { limit: 43 }, message: "must NOT have more than 43 characters" }];
                                      return false;
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/slug", schemaPath: "#/properties/clinics/items/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid2 = _errs9 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.name !== void 0) {
                                  let data4 = data1.name;
                                  const _errs11 = errors;
                                  if (errors === _errs11) {
                                    if (typeof data4 === "string") {
                                      if (func2(data4) > 100) {
                                        validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/name", schemaPath: "#/properties/clinics/items/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                        return false;
                                      } else {
                                        if (func2(data4) < 2) {
                                          validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/name", schemaPath: "#/properties/clinics/items/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                          return false;
                                        }
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/name", schemaPath: "#/properties/clinics/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs11 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.nameAr !== void 0) {
                                    let data5 = data1.nameAr;
                                    const _errs13 = errors;
                                    if (errors === _errs13) {
                                      if (typeof data5 === "string") {
                                        if (func2(data5) > 100) {
                                          validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/nameAr", schemaPath: "#/properties/clinics/items/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                          return false;
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/nameAr", schemaPath: "#/properties/clinics/items/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                    }
                                    var valid2 = _errs13 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.specialty !== void 0) {
                                      let data6 = data1.specialty;
                                      const _errs15 = errors;
                                      if (errors === _errs15) {
                                        if (typeof data6 === "string") {
                                          if (func2(data6) > 80) {
                                            validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/specialty", schemaPath: "#/properties/clinics/items/properties/specialty/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                            return false;
                                          } else {
                                            if (func2(data6) < 2) {
                                              validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/specialty", schemaPath: "#/properties/clinics/items/properties/specialty/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                              return false;
                                            }
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/specialty", schemaPath: "#/properties/clinics/items/properties/specialty/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid2 = _errs15 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.specialtyAr !== void 0) {
                                        let data7 = data1.specialtyAr;
                                        const _errs17 = errors;
                                        if (errors === _errs17) {
                                          if (typeof data7 === "string") {
                                            if (func2(data7) > 80) {
                                              validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/specialtyAr", schemaPath: "#/properties/clinics/items/properties/specialtyAr/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                              return false;
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/specialtyAr", schemaPath: "#/properties/clinics/items/properties/specialtyAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid2 = _errs17 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                      if (valid2) {
                                        if (data1.location !== void 0) {
                                          let data8 = data1.location;
                                          const _errs19 = errors;
                                          if (errors === _errs19) {
                                            if (typeof data8 === "string") {
                                              if (func2(data8) > 160) {
                                                validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/location", schemaPath: "#/properties/clinics/items/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                return false;
                                              } else {
                                                if (func2(data8) < 2) {
                                                  validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/location", schemaPath: "#/properties/clinics/items/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                  return false;
                                                }
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/location", schemaPath: "#/properties/clinics/items/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid2 = _errs19 === errors;
                                        } else {
                                          var valid2 = true;
                                        }
                                        if (valid2) {
                                          if (data1.locationAr !== void 0) {
                                            let data9 = data1.locationAr;
                                            const _errs21 = errors;
                                            if (errors === _errs21) {
                                              if (typeof data9 === "string") {
                                                if (func2(data9) > 160) {
                                                  validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/locationAr", schemaPath: "#/properties/clinics/items/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                  return false;
                                                }
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0 + "/locationAr", schemaPath: "#/properties/clinics/items/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                            }
                                            var valid2 = _errs21 === errors;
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
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/clinics/" + i0, schemaPath: "#/properties/clinics/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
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
                validate10.errors = [{ instancePath: instancePath + "/clinics", schemaPath: "#/properties/clinics/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.nextAfter !== void 0) {
              let data10 = data.nextAfter;
              const _errs23 = errors;
              if (!(typeof data10 == "number" && (!(data10 % 1) && !isNaN(data10)) && isFinite(data10)) && data10 !== null) {
                validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs23) {
                if (typeof data10 == "number" && isFinite(data10)) {
                  if (data10 > 9007199254740991 || isNaN(data10)) {
                    validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data10 < 1 || isNaN(data10)) {
                      validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs23 === errors;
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
  directory_page_default as default,
  validate
};
