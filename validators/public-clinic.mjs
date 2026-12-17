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

// public-clinic.mjs
var validate = validate10;
var public_clinic_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["clinicId", "slug", "timezone", "profile"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "maxLength": 43 }, "timezone": { "type": "string", "maxLength": 64 }, "profile": { "type": "object", "additionalProperties": false, "required": ["name", "nameAr", "specialty", "specialtyAr", "location", "locationAr", "description", "descriptionAr", "publicPhone", "publicEmail"], "properties": { "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "specialty": { "type": "string", "minLength": 2, "maxLength": 80 }, "specialtyAr": { "type": "string", "maxLength": 80 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "description": { "type": "string", "maxLength": 1200 }, "descriptionAr": { "type": "string", "maxLength": 1200 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "additionalPublicPhones": { "type": "array", "maxItems": 4, "uniqueItems": true, "description": "Optional additional owner-published clinic numbers. The legacy publicPhone stays the primary number; absent means unchanged on older profile writes.", "items": { "type": "string", "minLength": 1, "maxLength": 30, "pattern": "^(?=.*[0-9])[0-9+() .-]+$" } }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" } } }, "queuePolicy": { "type": "string", "enum": ["arrival", "managed"] } } };
var func2 = require_ucs2length().default;
var func4 = Object.prototype.hasOwnProperty;
var pattern0 = new RegExp("^[0-9+() .-]*$", "u");
var pattern1 = new RegExp("^(?=.*[0-9])[0-9+() .-]+$", "u");
var pattern2 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.clinicId === void 0 && (missing0 = "clinicId") || data.slug === void 0 && (missing0 = "slug") || data.timezone === void 0 && (missing0 = "timezone") || data.profile === void 0 && (missing0 = "profile")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "clinicId" || key0 === "slug" || key0 === "timezone" || key0 === "profile" || key0 === "queuePolicy")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.clinicId !== void 0) {
            let data0 = data.clinicId;
            const _errs2 = errors;
            if (!(typeof data0 == "number" && (!(data0 % 1) && !isNaN(data0)) && isFinite(data0))) {
              validate10.errors = [{ instancePath: instancePath + "/clinicId", schemaPath: "#/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
              return false;
            }
            if (errors === _errs2) {
              if (typeof data0 == "number" && isFinite(data0)) {
                if (data0 > 9007199254740991 || isNaN(data0)) {
                  validate10.errors = [{ instancePath: instancePath + "/clinicId", schemaPath: "#/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                  return false;
                } else {
                  if (data0 < 1 || isNaN(data0)) {
                    validate10.errors = [{ instancePath: instancePath + "/clinicId", schemaPath: "#/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                    return false;
                  }
                }
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.slug !== void 0) {
              let data1 = data.slug;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (func2(data1) > 43) {
                    validate10.errors = [{ instancePath: instancePath + "/slug", schemaPath: "#/properties/slug/maxLength", keyword: "maxLength", params: { limit: 43 }, message: "must NOT have more than 43 characters" }];
                    return false;
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/slug", schemaPath: "#/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.timezone !== void 0) {
                let data2 = data.timezone;
                const _errs6 = errors;
                if (errors === _errs6) {
                  if (typeof data2 === "string") {
                    if (func2(data2) > 64) {
                      validate10.errors = [{ instancePath: instancePath + "/timezone", schemaPath: "#/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                      return false;
                    }
                  } else {
                    validate10.errors = [{ instancePath: instancePath + "/timezone", schemaPath: "#/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.profile !== void 0) {
                  let data3 = data.profile;
                  const _errs8 = errors;
                  if (errors === _errs8) {
                    if (data3 && typeof data3 == "object" && !Array.isArray(data3)) {
                      let missing1;
                      if (data3.name === void 0 && (missing1 = "name") || data3.nameAr === void 0 && (missing1 = "nameAr") || data3.specialty === void 0 && (missing1 = "specialty") || data3.specialtyAr === void 0 && (missing1 = "specialtyAr") || data3.location === void 0 && (missing1 = "location") || data3.locationAr === void 0 && (missing1 = "locationAr") || data3.description === void 0 && (missing1 = "description") || data3.descriptionAr === void 0 && (missing1 = "descriptionAr") || data3.publicPhone === void 0 && (missing1 = "publicPhone") || data3.publicEmail === void 0 && (missing1 = "publicEmail")) {
                        validate10.errors = [{ instancePath: instancePath + "/profile", schemaPath: "#/properties/profile/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                        return false;
                      } else {
                        const _errs10 = errors;
                        for (const key1 in data3) {
                          if (!func4.call(schema11.properties.profile.properties, key1)) {
                            validate10.errors = [{ instancePath: instancePath + "/profile", schemaPath: "#/properties/profile/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                            return false;
                            break;
                          }
                        }
                        if (_errs10 === errors) {
                          if (data3.name !== void 0) {
                            let data4 = data3.name;
                            const _errs11 = errors;
                            if (errors === _errs11) {
                              if (typeof data4 === "string") {
                                if (func2(data4) > 100) {
                                  validate10.errors = [{ instancePath: instancePath + "/profile/name", schemaPath: "#/properties/profile/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                  return false;
                                } else {
                                  if (func2(data4) < 2) {
                                    validate10.errors = [{ instancePath: instancePath + "/profile/name", schemaPath: "#/properties/profile/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                    return false;
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/profile/name", schemaPath: "#/properties/profile/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                              }
                            }
                            var valid1 = _errs11 === errors;
                          } else {
                            var valid1 = true;
                          }
                          if (valid1) {
                            if (data3.nameAr !== void 0) {
                              let data5 = data3.nameAr;
                              const _errs13 = errors;
                              if (errors === _errs13) {
                                if (typeof data5 === "string") {
                                  if (func2(data5) > 100) {
                                    validate10.errors = [{ instancePath: instancePath + "/profile/nameAr", schemaPath: "#/properties/profile/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                    return false;
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/profile/nameAr", schemaPath: "#/properties/profile/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid1 = _errs13 === errors;
                            } else {
                              var valid1 = true;
                            }
                            if (valid1) {
                              if (data3.specialty !== void 0) {
                                let data6 = data3.specialty;
                                const _errs15 = errors;
                                if (errors === _errs15) {
                                  if (typeof data6 === "string") {
                                    if (func2(data6) > 80) {
                                      validate10.errors = [{ instancePath: instancePath + "/profile/specialty", schemaPath: "#/properties/profile/properties/specialty/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                      return false;
                                    } else {
                                      if (func2(data6) < 2) {
                                        validate10.errors = [{ instancePath: instancePath + "/profile/specialty", schemaPath: "#/properties/profile/properties/specialty/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                        return false;
                                      }
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/profile/specialty", schemaPath: "#/properties/profile/properties/specialty/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid1 = _errs15 === errors;
                              } else {
                                var valid1 = true;
                              }
                              if (valid1) {
                                if (data3.specialtyAr !== void 0) {
                                  let data7 = data3.specialtyAr;
                                  const _errs17 = errors;
                                  if (errors === _errs17) {
                                    if (typeof data7 === "string") {
                                      if (func2(data7) > 80) {
                                        validate10.errors = [{ instancePath: instancePath + "/profile/specialtyAr", schemaPath: "#/properties/profile/properties/specialtyAr/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/profile/specialtyAr", schemaPath: "#/properties/profile/properties/specialtyAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid1 = _errs17 === errors;
                                } else {
                                  var valid1 = true;
                                }
                                if (valid1) {
                                  if (data3.location !== void 0) {
                                    let data8 = data3.location;
                                    const _errs19 = errors;
                                    if (errors === _errs19) {
                                      if (typeof data8 === "string") {
                                        if (func2(data8) > 160) {
                                          validate10.errors = [{ instancePath: instancePath + "/profile/location", schemaPath: "#/properties/profile/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                          return false;
                                        } else {
                                          if (func2(data8) < 2) {
                                            validate10.errors = [{ instancePath: instancePath + "/profile/location", schemaPath: "#/properties/profile/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                            return false;
                                          }
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/profile/location", schemaPath: "#/properties/profile/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                    }
                                    var valid1 = _errs19 === errors;
                                  } else {
                                    var valid1 = true;
                                  }
                                  if (valid1) {
                                    if (data3.locationAr !== void 0) {
                                      let data9 = data3.locationAr;
                                      const _errs21 = errors;
                                      if (errors === _errs21) {
                                        if (typeof data9 === "string") {
                                          if (func2(data9) > 160) {
                                            validate10.errors = [{ instancePath: instancePath + "/profile/locationAr", schemaPath: "#/properties/profile/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                            return false;
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/profile/locationAr", schemaPath: "#/properties/profile/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                      }
                                      var valid1 = _errs21 === errors;
                                    } else {
                                      var valid1 = true;
                                    }
                                    if (valid1) {
                                      if (data3.description !== void 0) {
                                        let data10 = data3.description;
                                        const _errs23 = errors;
                                        if (errors === _errs23) {
                                          if (typeof data10 === "string") {
                                            if (func2(data10) > 1200) {
                                              validate10.errors = [{ instancePath: instancePath + "/profile/description", schemaPath: "#/properties/profile/properties/description/maxLength", keyword: "maxLength", params: { limit: 1200 }, message: "must NOT have more than 1200 characters" }];
                                              return false;
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/profile/description", schemaPath: "#/properties/profile/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid1 = _errs23 === errors;
                                      } else {
                                        var valid1 = true;
                                      }
                                      if (valid1) {
                                        if (data3.descriptionAr !== void 0) {
                                          let data11 = data3.descriptionAr;
                                          const _errs25 = errors;
                                          if (errors === _errs25) {
                                            if (typeof data11 === "string") {
                                              if (func2(data11) > 1200) {
                                                validate10.errors = [{ instancePath: instancePath + "/profile/descriptionAr", schemaPath: "#/properties/profile/properties/descriptionAr/maxLength", keyword: "maxLength", params: { limit: 1200 }, message: "must NOT have more than 1200 characters" }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/profile/descriptionAr", schemaPath: "#/properties/profile/properties/descriptionAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid1 = _errs25 === errors;
                                        } else {
                                          var valid1 = true;
                                        }
                                        if (valid1) {
                                          if (data3.publicPhone !== void 0) {
                                            let data12 = data3.publicPhone;
                                            const _errs27 = errors;
                                            if (errors === _errs27) {
                                              if (typeof data12 === "string") {
                                                if (func2(data12) > 30) {
                                                  validate10.errors = [{ instancePath: instancePath + "/profile/publicPhone", schemaPath: "#/properties/profile/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                  return false;
                                                } else {
                                                  if (!pattern0.test(data12)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/profile/publicPhone", schemaPath: "#/properties/profile/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                    return false;
                                                  }
                                                }
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/profile/publicPhone", schemaPath: "#/properties/profile/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                            }
                                            var valid1 = _errs27 === errors;
                                          } else {
                                            var valid1 = true;
                                          }
                                          if (valid1) {
                                            if (data3.additionalPublicPhones !== void 0) {
                                              let data13 = data3.additionalPublicPhones;
                                              const _errs29 = errors;
                                              if (errors === _errs29) {
                                                if (Array.isArray(data13)) {
                                                  if (data13.length > 4) {
                                                    validate10.errors = [{ instancePath: instancePath + "/profile/additionalPublicPhones", schemaPath: "#/properties/profile/properties/additionalPublicPhones/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                                    return false;
                                                  } else {
                                                    var valid2 = true;
                                                    const len0 = data13.length;
                                                    for (let i0 = 0; i0 < len0; i0++) {
                                                      let data14 = data13[i0];
                                                      const _errs31 = errors;
                                                      if (errors === _errs31) {
                                                        if (typeof data14 === "string") {
                                                          if (func2(data14) > 30) {
                                                            validate10.errors = [{ instancePath: instancePath + "/profile/additionalPublicPhones/" + i0, schemaPath: "#/properties/profile/properties/additionalPublicPhones/items/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                            return false;
                                                          } else {
                                                            if (func2(data14) < 1) {
                                                              validate10.errors = [{ instancePath: instancePath + "/profile/additionalPublicPhones/" + i0, schemaPath: "#/properties/profile/properties/additionalPublicPhones/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                              return false;
                                                            } else {
                                                              if (!pattern1.test(data14)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/profile/additionalPublicPhones/" + i0, schemaPath: "#/properties/profile/properties/additionalPublicPhones/items/pattern", keyword: "pattern", params: { pattern: "^(?=.*[0-9])[0-9+() .-]+$" }, message: 'must match pattern "^(?=.*[0-9])[0-9+() .-]+$"' }];
                                                                return false;
                                                              }
                                                            }
                                                          }
                                                        } else {
                                                          validate10.errors = [{ instancePath: instancePath + "/profile/additionalPublicPhones/" + i0, schemaPath: "#/properties/profile/properties/additionalPublicPhones/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid2 = _errs31 === errors;
                                                      if (!valid2) {
                                                        break;
                                                      }
                                                    }
                                                    if (valid2) {
                                                      let i1 = data13.length;
                                                      let j0;
                                                      if (i1 > 1) {
                                                        const indices0 = {};
                                                        for (; i1--; ) {
                                                          let item0 = data13[i1];
                                                          if (typeof item0 !== "string") {
                                                            continue;
                                                          }
                                                          if (typeof indices0[item0] == "number") {
                                                            j0 = indices0[item0];
                                                            validate10.errors = [{ instancePath: instancePath + "/profile/additionalPublicPhones", schemaPath: "#/properties/profile/properties/additionalPublicPhones/uniqueItems", keyword: "uniqueItems", params: { i: i1, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)" }];
                                                            return false;
                                                            break;
                                                          }
                                                          indices0[item0] = i1;
                                                        }
                                                      }
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/profile/additionalPublicPhones", schemaPath: "#/properties/profile/properties/additionalPublicPhones/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                  return false;
                                                }
                                              }
                                              var valid1 = _errs29 === errors;
                                            } else {
                                              var valid1 = true;
                                            }
                                            if (valid1) {
                                              if (data3.publicEmail !== void 0) {
                                                let data15 = data3.publicEmail;
                                                const _errs33 = errors;
                                                if (errors === _errs33) {
                                                  if (typeof data15 === "string") {
                                                    if (func2(data15) > 254) {
                                                      validate10.errors = [{ instancePath: instancePath + "/profile/publicEmail", schemaPath: "#/properties/profile/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                      return false;
                                                    } else {
                                                      if (!pattern2.test(data15)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/profile/publicEmail", schemaPath: "#/properties/profile/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                        return false;
                                                      }
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/profile/publicEmail", schemaPath: "#/properties/profile/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid1 = _errs33 === errors;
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
                      validate10.errors = [{ instancePath: instancePath + "/profile", schemaPath: "#/properties/profile/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                      return false;
                    }
                  }
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.queuePolicy !== void 0) {
                    let data16 = data.queuePolicy;
                    const _errs35 = errors;
                    if (typeof data16 !== "string") {
                      validate10.errors = [{ instancePath: instancePath + "/queuePolicy", schemaPath: "#/properties/queuePolicy/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                      return false;
                    }
                    if (!(data16 === "arrival" || data16 === "managed")) {
                      validate10.errors = [{ instancePath: instancePath + "/queuePolicy", schemaPath: "#/properties/queuePolicy/enum", keyword: "enum", params: { allowedValues: schema11.properties.queuePolicy.enum }, message: "must be equal to one of the allowed values" }];
                      return false;
                    }
                    var valid0 = _errs35 === errors;
                  } else {
                    var valid0 = true;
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
  public_clinic_default as default,
  validate
};
