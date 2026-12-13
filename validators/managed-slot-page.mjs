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

// managed-slot-page.mjs
var validate = validate10;
var managed_slot_page_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["slots", "nextAfter"], "properties": { "slots": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["id", "practitionerId", "publicName", "publicNameAr", "startsAt", "endsAt", "kind", "status"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "practitionerId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "status": { "type": "string", "enum": ["open", "booked", "cancelled"] } } } }, "nextAfter": { "type": "string", "nullable": true, "maxLength": 128, "pattern": "^[A-Za-z0-9_-]+$" } } };
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern1 = new RegExp("^[A-Za-z0-9_-]+$", "u");
var func2 = require_ucs2length().default;
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.slots === void 0 && (missing0 = "slots") || data.nextAfter === void 0 && (missing0 = "nextAfter")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "slots" || key0 === "nextAfter")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.slots !== void 0) {
            let data0 = data.slots;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 50) {
                  validate10.errors = [{ instancePath: instancePath + "/slots", schemaPath: "#/properties/slots/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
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
                        if (data1.id === void 0 && (missing1 = "id") || data1.practitionerId === void 0 && (missing1 = "practitionerId") || data1.publicName === void 0 && (missing1 = "publicName") || data1.publicNameAr === void 0 && (missing1 = "publicNameAr") || data1.startsAt === void 0 && (missing1 = "startsAt") || data1.endsAt === void 0 && (missing1 = "endsAt") || data1.kind === void 0 && (missing1 = "kind") || data1.status === void 0 && (missing1 = "status")) {
                          validate10.errors = [{ instancePath: instancePath + "/slots/" + i0, schemaPath: "#/properties/slots/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!(key1 === "id" || key1 === "publicName" || key1 === "publicNameAr" || key1 === "startsAt" || key1 === "endsAt" || key1 === "kind" || key1 === "practitionerId" || key1 === "status")) {
                              validate10.errors = [{ instancePath: instancePath + "/slots/" + i0, schemaPath: "#/properties/slots/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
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
                                    validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/id", schemaPath: "#/properties/slots/items/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                    return false;
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/id", schemaPath: "#/properties/slots/items/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                              }
                              var valid2 = _errs7 === errors;
                            } else {
                              var valid2 = true;
                            }
                            if (valid2) {
                              if (data1.publicName !== void 0) {
                                let data3 = data1.publicName;
                                const _errs9 = errors;
                                if (errors === _errs9) {
                                  if (typeof data3 === "string") {
                                    if (func2(data3) > 100) {
                                      validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/publicName", schemaPath: "#/properties/slots/items/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                      return false;
                                    } else {
                                      if (func2(data3) < 2) {
                                        validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/publicName", schemaPath: "#/properties/slots/items/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                        return false;
                                      }
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/publicName", schemaPath: "#/properties/slots/items/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid2 = _errs9 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.publicNameAr !== void 0) {
                                  let data4 = data1.publicNameAr;
                                  const _errs11 = errors;
                                  if (errors === _errs11) {
                                    if (typeof data4 === "string") {
                                      if (func2(data4) > 100) {
                                        validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/publicNameAr", schemaPath: "#/properties/slots/items/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/publicNameAr", schemaPath: "#/properties/slots/items/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs11 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.startsAt !== void 0) {
                                    let data5 = data1.startsAt;
                                    const _errs13 = errors;
                                    if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
                                      validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/startsAt", schemaPath: "#/properties/slots/items/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                      return false;
                                    }
                                    if (errors === _errs13) {
                                      if (typeof data5 == "number" && isFinite(data5)) {
                                        if (data5 > 9007199254740991 || isNaN(data5)) {
                                          validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/startsAt", schemaPath: "#/properties/slots/items/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                          return false;
                                        } else {
                                          if (data5 < 1 || isNaN(data5)) {
                                            validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/startsAt", schemaPath: "#/properties/slots/items/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                            return false;
                                          }
                                        }
                                      }
                                    }
                                    var valid2 = _errs13 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.endsAt !== void 0) {
                                      let data6 = data1.endsAt;
                                      const _errs15 = errors;
                                      if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
                                        validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/endsAt", schemaPath: "#/properties/slots/items/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                        return false;
                                      }
                                      if (errors === _errs15) {
                                        if (typeof data6 == "number" && isFinite(data6)) {
                                          if (data6 > 9007199254740991 || isNaN(data6)) {
                                            validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/endsAt", schemaPath: "#/properties/slots/items/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                            return false;
                                          } else {
                                            if (data6 < 1 || isNaN(data6)) {
                                              validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/endsAt", schemaPath: "#/properties/slots/items/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                              return false;
                                            }
                                          }
                                        }
                                      }
                                      var valid2 = _errs15 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.kind !== void 0) {
                                        let data7 = data1.kind;
                                        const _errs17 = errors;
                                        if (typeof data7 !== "string") {
                                          validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/kind", schemaPath: "#/properties/slots/items/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                          return false;
                                        }
                                        if (!(data7 === "clinic" || data7 === "video")) {
                                          validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/kind", schemaPath: "#/properties/slots/items/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.slots.items.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                          return false;
                                        }
                                        var valid2 = _errs17 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                      if (valid2) {
                                        if (data1.practitionerId !== void 0) {
                                          let data8 = data1.practitionerId;
                                          const _errs19 = errors;
                                          if (!(typeof data8 == "number" && (!(data8 % 1) && !isNaN(data8)) && isFinite(data8))) {
                                            validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/practitionerId", schemaPath: "#/properties/slots/items/properties/practitionerId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                            return false;
                                          }
                                          if (errors === _errs19) {
                                            if (typeof data8 == "number" && isFinite(data8)) {
                                              if (data8 > 9007199254740991 || isNaN(data8)) {
                                                validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/practitionerId", schemaPath: "#/properties/slots/items/properties/practitionerId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                return false;
                                              } else {
                                                if (data8 < 1 || isNaN(data8)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/practitionerId", schemaPath: "#/properties/slots/items/properties/practitionerId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                  return false;
                                                }
                                              }
                                            }
                                          }
                                          var valid2 = _errs19 === errors;
                                        } else {
                                          var valid2 = true;
                                        }
                                        if (valid2) {
                                          if (data1.status !== void 0) {
                                            let data9 = data1.status;
                                            const _errs21 = errors;
                                            if (typeof data9 !== "string") {
                                              validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/status", schemaPath: "#/properties/slots/items/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                            if (!(data9 === "open" || data9 === "booked" || data9 === "cancelled")) {
                                              validate10.errors = [{ instancePath: instancePath + "/slots/" + i0 + "/status", schemaPath: "#/properties/slots/items/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.slots.items.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                              return false;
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
                        validate10.errors = [{ instancePath: instancePath + "/slots/" + i0, schemaPath: "#/properties/slots/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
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
                validate10.errors = [{ instancePath: instancePath + "/slots", schemaPath: "#/properties/slots/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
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
              if (typeof data10 !== "string" && data10 !== null) {
                validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
              if (errors === _errs23) {
                if (typeof data10 === "string") {
                  if (func2(data10) > 128) {
                    validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/maxLength", keyword: "maxLength", params: { limit: 128 }, message: "must NOT have more than 128 characters" }];
                    return false;
                  } else {
                    if (!pattern1.test(data10)) {
                      validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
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
  managed_slot_page_default as default,
  validate
};
