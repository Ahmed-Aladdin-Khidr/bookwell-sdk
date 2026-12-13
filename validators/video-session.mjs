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

// video-session.mjs
var validate = validate10;
var video_session_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["sessionId", "epoch", "state", "participant", "expiresAt", "canAdmit", "canSignal", "connectivity", "iceServers", "generatedAt", "refreshAfterSeconds"], "properties": { "sessionId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "epoch": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "state": { "type": "string", "enum": ["waiting", "admitted", "ended", "expired"] }, "participant": { "type": "string", "enum": ["patient", "clinician"] }, "expiresAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "canAdmit": { "type": "boolean" }, "canSignal": { "type": "boolean" }, "connectivity": { "type": "string", "enum": ["direct_only", "relay_available"], "description": "Direct-only calls may fail on restrictive networks. No automatic paid fallback." }, "iceServers": { "type": "array", "maxItems": 4, "items": { "type": "object", "additionalProperties": false, "required": ["urls", "username", "credential"], "properties": { "urls": { "type": "array", "minItems": 1, "maxItems": 4, "items": { "type": "string", "maxLength": 256, "pattern": "^(stun|stuns|turn|turns):[^\\s]+$" } }, "username": { "type": "string", "nullable": true, "maxLength": 256 }, "credential": { "type": "string", "nullable": true, "maxLength": 1024, "description": "Short-lived relay credential only, never a provider secret." } } } }, "generatedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "refreshAfterSeconds": { "type": "integer", "enum": [3] } } };
var func2 = Object.prototype.hasOwnProperty;
var func3 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("^(stun|stuns|turn|turns):[^\\s]+$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.sessionId === void 0 && (missing0 = "sessionId") || data.epoch === void 0 && (missing0 = "epoch") || data.state === void 0 && (missing0 = "state") || data.participant === void 0 && (missing0 = "participant") || data.expiresAt === void 0 && (missing0 = "expiresAt") || data.canAdmit === void 0 && (missing0 = "canAdmit") || data.canSignal === void 0 && (missing0 = "canSignal") || data.connectivity === void 0 && (missing0 = "connectivity") || data.iceServers === void 0 && (missing0 = "iceServers") || data.generatedAt === void 0 && (missing0 = "generatedAt") || data.refreshAfterSeconds === void 0 && (missing0 = "refreshAfterSeconds")) {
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
          if (data.sessionId !== void 0) {
            let data0 = data.sessionId;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (typeof data0 === "string") {
                if (!pattern0.test(data0)) {
                  validate10.errors = [{ instancePath: instancePath + "/sessionId", schemaPath: "#/properties/sessionId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                  return false;
                }
              } else {
                validate10.errors = [{ instancePath: instancePath + "/sessionId", schemaPath: "#/properties/sessionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.epoch !== void 0) {
              let data1 = data.epoch;
              const _errs4 = errors;
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (!pattern0.test(data1)) {
                    validate10.errors = [{ instancePath: instancePath + "/epoch", schemaPath: "#/properties/epoch/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                    return false;
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/epoch", schemaPath: "#/properties/epoch/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.state !== void 0) {
                let data2 = data.state;
                const _errs6 = errors;
                if (typeof data2 !== "string") {
                  validate10.errors = [{ instancePath: instancePath + "/state", schemaPath: "#/properties/state/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
                if (!(data2 === "waiting" || data2 === "admitted" || data2 === "ended" || data2 === "expired")) {
                  validate10.errors = [{ instancePath: instancePath + "/state", schemaPath: "#/properties/state/enum", keyword: "enum", params: { allowedValues: schema11.properties.state.enum }, message: "must be equal to one of the allowed values" }];
                  return false;
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.participant !== void 0) {
                  let data3 = data.participant;
                  const _errs8 = errors;
                  if (typeof data3 !== "string") {
                    validate10.errors = [{ instancePath: instancePath + "/participant", schemaPath: "#/properties/participant/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                  }
                  if (!(data3 === "patient" || data3 === "clinician")) {
                    validate10.errors = [{ instancePath: instancePath + "/participant", schemaPath: "#/properties/participant/enum", keyword: "enum", params: { allowedValues: schema11.properties.participant.enum }, message: "must be equal to one of the allowed values" }];
                    return false;
                  }
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.expiresAt !== void 0) {
                    let data4 = data.expiresAt;
                    const _errs10 = errors;
                    if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
                      validate10.errors = [{ instancePath: instancePath + "/expiresAt", schemaPath: "#/properties/expiresAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (errors === _errs10) {
                      if (typeof data4 == "number" && isFinite(data4)) {
                        if (data4 > 9007199254740991 || isNaN(data4)) {
                          validate10.errors = [{ instancePath: instancePath + "/expiresAt", schemaPath: "#/properties/expiresAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                          return false;
                        } else {
                          if (data4 < 1 || isNaN(data4)) {
                            validate10.errors = [{ instancePath: instancePath + "/expiresAt", schemaPath: "#/properties/expiresAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                            return false;
                          }
                        }
                      }
                    }
                    var valid0 = _errs10 === errors;
                  } else {
                    var valid0 = true;
                  }
                  if (valid0) {
                    if (data.canAdmit !== void 0) {
                      const _errs12 = errors;
                      if (typeof data.canAdmit !== "boolean") {
                        validate10.errors = [{ instancePath: instancePath + "/canAdmit", schemaPath: "#/properties/canAdmit/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                        return false;
                      }
                      var valid0 = _errs12 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.canSignal !== void 0) {
                        const _errs14 = errors;
                        if (typeof data.canSignal !== "boolean") {
                          validate10.errors = [{ instancePath: instancePath + "/canSignal", schemaPath: "#/properties/canSignal/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                          return false;
                        }
                        var valid0 = _errs14 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.connectivity !== void 0) {
                          let data7 = data.connectivity;
                          const _errs16 = errors;
                          if (typeof data7 !== "string") {
                            validate10.errors = [{ instancePath: instancePath + "/connectivity", schemaPath: "#/properties/connectivity/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                          }
                          if (!(data7 === "direct_only" || data7 === "relay_available")) {
                            validate10.errors = [{ instancePath: instancePath + "/connectivity", schemaPath: "#/properties/connectivity/enum", keyword: "enum", params: { allowedValues: schema11.properties.connectivity.enum }, message: "must be equal to one of the allowed values" }];
                            return false;
                          }
                          var valid0 = _errs16 === errors;
                        } else {
                          var valid0 = true;
                        }
                        if (valid0) {
                          if (data.iceServers !== void 0) {
                            let data8 = data.iceServers;
                            const _errs18 = errors;
                            if (errors === _errs18) {
                              if (Array.isArray(data8)) {
                                if (data8.length > 4) {
                                  validate10.errors = [{ instancePath: instancePath + "/iceServers", schemaPath: "#/properties/iceServers/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                  return false;
                                } else {
                                  var valid1 = true;
                                  const len0 = data8.length;
                                  for (let i0 = 0; i0 < len0; i0++) {
                                    let data9 = data8[i0];
                                    const _errs20 = errors;
                                    if (errors === _errs20) {
                                      if (data9 && typeof data9 == "object" && !Array.isArray(data9)) {
                                        let missing1;
                                        if (data9.urls === void 0 && (missing1 = "urls") || data9.username === void 0 && (missing1 = "username") || data9.credential === void 0 && (missing1 = "credential")) {
                                          validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0, schemaPath: "#/properties/iceServers/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                          return false;
                                        } else {
                                          const _errs22 = errors;
                                          for (const key1 in data9) {
                                            if (!(key1 === "urls" || key1 === "username" || key1 === "credential")) {
                                              validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0, schemaPath: "#/properties/iceServers/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                                              return false;
                                              break;
                                            }
                                          }
                                          if (_errs22 === errors) {
                                            if (data9.urls !== void 0) {
                                              let data10 = data9.urls;
                                              const _errs23 = errors;
                                              if (errors === _errs23) {
                                                if (Array.isArray(data10)) {
                                                  if (data10.length > 4) {
                                                    validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/urls", schemaPath: "#/properties/iceServers/items/properties/urls/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                                    return false;
                                                  } else {
                                                    if (data10.length < 1) {
                                                      validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/urls", schemaPath: "#/properties/iceServers/items/properties/urls/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }];
                                                      return false;
                                                    } else {
                                                      var valid3 = true;
                                                      const len1 = data10.length;
                                                      for (let i1 = 0; i1 < len1; i1++) {
                                                        let data11 = data10[i1];
                                                        const _errs25 = errors;
                                                        if (errors === _errs25) {
                                                          if (typeof data11 === "string") {
                                                            if (func3(data11) > 256) {
                                                              validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/urls/" + i1, schemaPath: "#/properties/iceServers/items/properties/urls/items/maxLength", keyword: "maxLength", params: { limit: 256 }, message: "must NOT have more than 256 characters" }];
                                                              return false;
                                                            } else {
                                                              if (!pattern2.test(data11)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/urls/" + i1, schemaPath: "#/properties/iceServers/items/properties/urls/items/pattern", keyword: "pattern", params: { pattern: "^(stun|stuns|turn|turns):[^\\s]+$" }, message: 'must match pattern "^(stun|stuns|turn|turns):[^\\s]+$"' }];
                                                                return false;
                                                              }
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/urls/" + i1, schemaPath: "#/properties/iceServers/items/properties/urls/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid3 = _errs25 === errors;
                                                        if (!valid3) {
                                                          break;
                                                        }
                                                      }
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/urls", schemaPath: "#/properties/iceServers/items/properties/urls/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                  return false;
                                                }
                                              }
                                              var valid2 = _errs23 === errors;
                                            } else {
                                              var valid2 = true;
                                            }
                                            if (valid2) {
                                              if (data9.username !== void 0) {
                                                let data12 = data9.username;
                                                const _errs27 = errors;
                                                if (typeof data12 !== "string" && data12 !== null) {
                                                  validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/username", schemaPath: "#/properties/iceServers/items/properties/username/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                                if (errors === _errs27) {
                                                  if (typeof data12 === "string") {
                                                    if (func3(data12) > 256) {
                                                      validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/username", schemaPath: "#/properties/iceServers/items/properties/username/maxLength", keyword: "maxLength", params: { limit: 256 }, message: "must NOT have more than 256 characters" }];
                                                      return false;
                                                    }
                                                  }
                                                }
                                                var valid2 = _errs27 === errors;
                                              } else {
                                                var valid2 = true;
                                              }
                                              if (valid2) {
                                                if (data9.credential !== void 0) {
                                                  let data13 = data9.credential;
                                                  const _errs30 = errors;
                                                  if (typeof data13 !== "string" && data13 !== null) {
                                                    validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/credential", schemaPath: "#/properties/iceServers/items/properties/credential/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                  if (errors === _errs30) {
                                                    if (typeof data13 === "string") {
                                                      if (func3(data13) > 1024) {
                                                        validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0 + "/credential", schemaPath: "#/properties/iceServers/items/properties/credential/maxLength", keyword: "maxLength", params: { limit: 1024 }, message: "must NOT have more than 1024 characters" }];
                                                        return false;
                                                      }
                                                    }
                                                  }
                                                  var valid2 = _errs30 === errors;
                                                } else {
                                                  var valid2 = true;
                                                }
                                              }
                                            }
                                          }
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/iceServers/" + i0, schemaPath: "#/properties/iceServers/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                        return false;
                                      }
                                    }
                                    var valid1 = _errs20 === errors;
                                    if (!valid1) {
                                      break;
                                    }
                                  }
                                }
                              } else {
                                validate10.errors = [{ instancePath: instancePath + "/iceServers", schemaPath: "#/properties/iceServers/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                return false;
                              }
                            }
                            var valid0 = _errs18 === errors;
                          } else {
                            var valid0 = true;
                          }
                          if (valid0) {
                            if (data.generatedAt !== void 0) {
                              let data14 = data.generatedAt;
                              const _errs33 = errors;
                              if (!(typeof data14 == "number" && (!(data14 % 1) && !isNaN(data14)) && isFinite(data14))) {
                                validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (errors === _errs33) {
                                if (typeof data14 == "number" && isFinite(data14)) {
                                  if (data14 > 9007199254740991 || isNaN(data14)) {
                                    validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                    return false;
                                  } else {
                                    if (data14 < 1 || isNaN(data14)) {
                                      validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                      return false;
                                    }
                                  }
                                }
                              }
                              var valid0 = _errs33 === errors;
                            } else {
                              var valid0 = true;
                            }
                            if (valid0) {
                              if (data.refreshAfterSeconds !== void 0) {
                                let data15 = data.refreshAfterSeconds;
                                const _errs35 = errors;
                                if (!(typeof data15 == "number" && (!(data15 % 1) && !isNaN(data15)) && isFinite(data15))) {
                                  validate10.errors = [{ instancePath: instancePath + "/refreshAfterSeconds", schemaPath: "#/properties/refreshAfterSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                  return false;
                                }
                                if (!(data15 === 3)) {
                                  validate10.errors = [{ instancePath: instancePath + "/refreshAfterSeconds", schemaPath: "#/properties/refreshAfterSeconds/enum", keyword: "enum", params: { allowedValues: schema11.properties.refreshAfterSeconds.enum }, message: "must be equal to one of the allowed values" }];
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
  video_session_default as default,
  validate
};
