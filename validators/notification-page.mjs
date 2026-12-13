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

// notification-page.mjs
var validate = validate10;
var notification_page_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["notifications", "unreadCount", "nextAfter", "generatedAt", "refreshAfterSeconds"], "properties": { "notifications": { "type": "array", "maxItems": 50, "items": { "description": "Recipient-private current-care update. Video requests notify only the currently assigned clinician; video admission notifies only the patient. Delivery and navigation must reauthorize current access. Each accepted video session may create its own request/admission event; retries never duplicate it. Notifications do not grant media consent, start devices or expose signaling, join links or recordings.", "type": "object", "additionalProperties": false, "required": ["id", "kind", "occurredAt", "readAt", "clinic", "appointmentId"], "properties": { "id": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["appointment_booked", "arrival_requested", "patient_checked_in", "consultation_started", "consultation_completed", "appointment_cancelled", "video_requested", "video_admitted"] }, "occurredAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "readAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991 }, "clinic": { "type": "object", "additionalProperties": false, "required": ["clinicId", "name", "nameAr"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 } } }, "appointmentId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "description": "Private local navigation hint only. Reauthorize the destination; never transmit it to analytics or notification lock screens." } } } }, "unreadCount": { "type": "integer", "format": "int64", "minimum": 0, "maximum": 9007199254740991 }, "nextAfter": { "type": "string", "nullable": true, "maxLength": 128, "pattern": "^[A-Za-z0-9_-]+$" }, "generatedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "refreshAfterSeconds": { "type": "integer", "enum": [30] } } };
var func2 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern1 = new RegExp("^[A-Za-z0-9_-]+$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.notifications === void 0 && (missing0 = "notifications") || data.unreadCount === void 0 && (missing0 = "unreadCount") || data.nextAfter === void 0 && (missing0 = "nextAfter") || data.generatedAt === void 0 && (missing0 = "generatedAt") || data.refreshAfterSeconds === void 0 && (missing0 = "refreshAfterSeconds")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "notifications" || key0 === "unreadCount" || key0 === "nextAfter" || key0 === "generatedAt" || key0 === "refreshAfterSeconds")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.notifications !== void 0) {
            let data0 = data.notifications;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 50) {
                  validate10.errors = [{ instancePath: instancePath + "/notifications", schemaPath: "#/properties/notifications/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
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
                        if (data1.id === void 0 && (missing1 = "id") || data1.kind === void 0 && (missing1 = "kind") || data1.occurredAt === void 0 && (missing1 = "occurredAt") || data1.readAt === void 0 && (missing1 = "readAt") || data1.clinic === void 0 && (missing1 = "clinic") || data1.appointmentId === void 0 && (missing1 = "appointmentId")) {
                          validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0, schemaPath: "#/properties/notifications/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!(key1 === "id" || key1 === "kind" || key1 === "occurredAt" || key1 === "readAt" || key1 === "clinic" || key1 === "appointmentId")) {
                              validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0, schemaPath: "#/properties/notifications/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs6 === errors) {
                            if (data1.id !== void 0) {
                              let data2 = data1.id;
                              const _errs7 = errors;
                              if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                                validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/id", schemaPath: "#/properties/notifications/items/properties/id/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (errors === _errs7) {
                                if (typeof data2 == "number" && isFinite(data2)) {
                                  if (data2 > 9007199254740991 || isNaN(data2)) {
                                    validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/id", schemaPath: "#/properties/notifications/items/properties/id/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                    return false;
                                  } else {
                                    if (data2 < 1 || isNaN(data2)) {
                                      validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/id", schemaPath: "#/properties/notifications/items/properties/id/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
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
                              if (data1.kind !== void 0) {
                                let data3 = data1.kind;
                                const _errs9 = errors;
                                if (typeof data3 !== "string") {
                                  validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/kind", schemaPath: "#/properties/notifications/items/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                  return false;
                                }
                                if (!(data3 === "appointment_booked" || data3 === "arrival_requested" || data3 === "patient_checked_in" || data3 === "consultation_started" || data3 === "consultation_completed" || data3 === "appointment_cancelled" || data3 === "video_requested" || data3 === "video_admitted")) {
                                  validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/kind", schemaPath: "#/properties/notifications/items/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.notifications.items.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                  return false;
                                }
                                var valid2 = _errs9 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.occurredAt !== void 0) {
                                  let data4 = data1.occurredAt;
                                  const _errs11 = errors;
                                  if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
                                    validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/occurredAt", schemaPath: "#/properties/notifications/items/properties/occurredAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                    return false;
                                  }
                                  if (errors === _errs11) {
                                    if (typeof data4 == "number" && isFinite(data4)) {
                                      if (data4 > 9007199254740991 || isNaN(data4)) {
                                        validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/occurredAt", schemaPath: "#/properties/notifications/items/properties/occurredAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                        return false;
                                      } else {
                                        if (data4 < 1 || isNaN(data4)) {
                                          validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/occurredAt", schemaPath: "#/properties/notifications/items/properties/occurredAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                          return false;
                                        }
                                      }
                                    }
                                  }
                                  var valid2 = _errs11 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.readAt !== void 0) {
                                    let data5 = data1.readAt;
                                    const _errs13 = errors;
                                    if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5)) && data5 !== null) {
                                      validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/readAt", schemaPath: "#/properties/notifications/items/properties/readAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                      return false;
                                    }
                                    if (errors === _errs13) {
                                      if (typeof data5 == "number" && isFinite(data5)) {
                                        if (data5 > 9007199254740991 || isNaN(data5)) {
                                          validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/readAt", schemaPath: "#/properties/notifications/items/properties/readAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                          return false;
                                        } else {
                                          if (data5 < 1 || isNaN(data5)) {
                                            validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/readAt", schemaPath: "#/properties/notifications/items/properties/readAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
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
                                    if (data1.clinic !== void 0) {
                                      let data6 = data1.clinic;
                                      const _errs16 = errors;
                                      if (errors === _errs16) {
                                        if (data6 && typeof data6 == "object" && !Array.isArray(data6)) {
                                          let missing2;
                                          if (data6.clinicId === void 0 && (missing2 = "clinicId") || data6.name === void 0 && (missing2 = "name") || data6.nameAr === void 0 && (missing2 = "nameAr")) {
                                            validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic", schemaPath: "#/properties/notifications/items/properties/clinic/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                            return false;
                                          } else {
                                            const _errs18 = errors;
                                            for (const key2 in data6) {
                                              if (!(key2 === "clinicId" || key2 === "name" || key2 === "nameAr")) {
                                                validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic", schemaPath: "#/properties/notifications/items/properties/clinic/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                                return false;
                                                break;
                                              }
                                            }
                                            if (_errs18 === errors) {
                                              if (data6.clinicId !== void 0) {
                                                let data7 = data6.clinicId;
                                                const _errs19 = errors;
                                                if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
                                                  validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic/clinicId", schemaPath: "#/properties/notifications/items/properties/clinic/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                  return false;
                                                }
                                                if (errors === _errs19) {
                                                  if (typeof data7 == "number" && isFinite(data7)) {
                                                    if (data7 > 9007199254740991 || isNaN(data7)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic/clinicId", schemaPath: "#/properties/notifications/items/properties/clinic/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                      return false;
                                                    } else {
                                                      if (data7 < 1 || isNaN(data7)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic/clinicId", schemaPath: "#/properties/notifications/items/properties/clinic/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                        return false;
                                                      }
                                                    }
                                                  }
                                                }
                                                var valid3 = _errs19 === errors;
                                              } else {
                                                var valid3 = true;
                                              }
                                              if (valid3) {
                                                if (data6.name !== void 0) {
                                                  let data8 = data6.name;
                                                  const _errs21 = errors;
                                                  if (errors === _errs21) {
                                                    if (typeof data8 === "string") {
                                                      if (func2(data8) > 100) {
                                                        validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic/name", schemaPath: "#/properties/notifications/items/properties/clinic/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                        return false;
                                                      } else {
                                                        if (func2(data8) < 2) {
                                                          validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic/name", schemaPath: "#/properties/notifications/items/properties/clinic/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                          return false;
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic/name", schemaPath: "#/properties/notifications/items/properties/clinic/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid3 = _errs21 === errors;
                                                } else {
                                                  var valid3 = true;
                                                }
                                                if (valid3) {
                                                  if (data6.nameAr !== void 0) {
                                                    let data9 = data6.nameAr;
                                                    const _errs23 = errors;
                                                    if (errors === _errs23) {
                                                      if (typeof data9 === "string") {
                                                        if (func2(data9) > 100) {
                                                          validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic/nameAr", schemaPath: "#/properties/notifications/items/properties/clinic/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                          return false;
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic/nameAr", schemaPath: "#/properties/notifications/items/properties/clinic/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid3 = _errs23 === errors;
                                                  } else {
                                                    var valid3 = true;
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        } else {
                                          validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/clinic", schemaPath: "#/properties/notifications/items/properties/clinic/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                          return false;
                                        }
                                      }
                                      var valid2 = _errs16 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.appointmentId !== void 0) {
                                        let data10 = data1.appointmentId;
                                        const _errs25 = errors;
                                        if (errors === _errs25) {
                                          if (typeof data10 === "string") {
                                            if (!pattern0.test(data10)) {
                                              validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/appointmentId", schemaPath: "#/properties/notifications/items/properties/appointmentId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                              return false;
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0 + "/appointmentId", schemaPath: "#/properties/notifications/items/properties/appointmentId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid2 = _errs25 === errors;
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
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/notifications/" + i0, schemaPath: "#/properties/notifications/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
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
                validate10.errors = [{ instancePath: instancePath + "/notifications", schemaPath: "#/properties/notifications/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.unreadCount !== void 0) {
              let data11 = data.unreadCount;
              const _errs27 = errors;
              if (!(typeof data11 == "number" && (!(data11 % 1) && !isNaN(data11)) && isFinite(data11))) {
                validate10.errors = [{ instancePath: instancePath + "/unreadCount", schemaPath: "#/properties/unreadCount/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs27) {
                if (typeof data11 == "number" && isFinite(data11)) {
                  if (data11 > 9007199254740991 || isNaN(data11)) {
                    validate10.errors = [{ instancePath: instancePath + "/unreadCount", schemaPath: "#/properties/unreadCount/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data11 < 0 || isNaN(data11)) {
                      validate10.errors = [{ instancePath: instancePath + "/unreadCount", schemaPath: "#/properties/unreadCount/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs27 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.nextAfter !== void 0) {
                let data12 = data.nextAfter;
                const _errs29 = errors;
                if (typeof data12 !== "string" && data12 !== null) {
                  validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
                if (errors === _errs29) {
                  if (typeof data12 === "string") {
                    if (func2(data12) > 128) {
                      validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/maxLength", keyword: "maxLength", params: { limit: 128 }, message: "must NOT have more than 128 characters" }];
                      return false;
                    } else {
                      if (!pattern1.test(data12)) {
                        validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]+$" }, message: 'must match pattern "^[A-Za-z0-9_-]+$"' }];
                        return false;
                      }
                    }
                  }
                }
                var valid0 = _errs29 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.generatedAt !== void 0) {
                  let data13 = data.generatedAt;
                  const _errs32 = errors;
                  if (!(typeof data13 == "number" && (!(data13 % 1) && !isNaN(data13)) && isFinite(data13))) {
                    validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                    return false;
                  }
                  if (errors === _errs32) {
                    if (typeof data13 == "number" && isFinite(data13)) {
                      if (data13 > 9007199254740991 || isNaN(data13)) {
                        validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                        return false;
                      } else {
                        if (data13 < 1 || isNaN(data13)) {
                          validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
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
                  if (data.refreshAfterSeconds !== void 0) {
                    let data14 = data.refreshAfterSeconds;
                    const _errs34 = errors;
                    if (!(typeof data14 == "number" && (!(data14 % 1) && !isNaN(data14)) && isFinite(data14))) {
                      validate10.errors = [{ instancePath: instancePath + "/refreshAfterSeconds", schemaPath: "#/properties/refreshAfterSeconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (!(data14 === 30)) {
                      validate10.errors = [{ instancePath: instancePath + "/refreshAfterSeconds", schemaPath: "#/properties/refreshAfterSeconds/enum", keyword: "enum", params: { allowedValues: schema11.properties.refreshAfterSeconds.enum }, message: "must be equal to one of the allowed values" }];
                      return false;
                    }
                    var valid0 = _errs34 === errors;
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
  notification_page_default as default,
  validate
};
