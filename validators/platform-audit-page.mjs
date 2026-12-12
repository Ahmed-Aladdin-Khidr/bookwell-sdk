// Generated from spec/openapi.yaml. Do not edit.
// platform-audit-page.mjs
var validate = validate10;
var platform_audit_page_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["entries", "nextAfter"], "properties": { "entries": { "type": "array", "maxItems": 100, "items": { "type": "object", "additionalProperties": false, "required": ["id", "clinicId", "actorKey", "status", "reason", "version", "occurredAt"], "properties": { "id": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "actorKey": { "type": "string", "pattern": "^[a-f0-9]{64}$" }, "status": { "type": "string", "enum": ["active", "paused"] }, "reason": { "type": "string", "enum": ["quality_review", "owner_request", "security_review", "resolved"] }, "version": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "occurredAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 } } } }, "nextAfter": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true } } };
var pattern0 = new RegExp("^[a-f0-9]{64}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.entries === void 0 && (missing0 = "entries") || data.nextAfter === void 0 && (missing0 = "nextAfter")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "entries" || key0 === "nextAfter")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.entries !== void 0) {
            let data0 = data.entries;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 100) {
                  validate10.errors = [{ instancePath: instancePath + "/entries", schemaPath: "#/properties/entries/maxItems", keyword: "maxItems", params: { limit: 100 }, message: "must NOT have more than 100 items" }];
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
                        if (data1.id === void 0 && (missing1 = "id") || data1.clinicId === void 0 && (missing1 = "clinicId") || data1.actorKey === void 0 && (missing1 = "actorKey") || data1.status === void 0 && (missing1 = "status") || data1.reason === void 0 && (missing1 = "reason") || data1.version === void 0 && (missing1 = "version") || data1.occurredAt === void 0 && (missing1 = "occurredAt")) {
                          validate10.errors = [{ instancePath: instancePath + "/entries/" + i0, schemaPath: "#/properties/entries/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!(key1 === "id" || key1 === "clinicId" || key1 === "actorKey" || key1 === "status" || key1 === "reason" || key1 === "version" || key1 === "occurredAt")) {
                              validate10.errors = [{ instancePath: instancePath + "/entries/" + i0, schemaPath: "#/properties/entries/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs6 === errors) {
                            if (data1.id !== void 0) {
                              let data2 = data1.id;
                              const _errs7 = errors;
                              if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                                validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/id", schemaPath: "#/properties/entries/items/properties/id/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                              }
                              if (errors === _errs7) {
                                if (typeof data2 == "number" && isFinite(data2)) {
                                  if (data2 > 9007199254740991 || isNaN(data2)) {
                                    validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/id", schemaPath: "#/properties/entries/items/properties/id/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                    return false;
                                  } else {
                                    if (data2 < 1 || isNaN(data2)) {
                                      validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/id", schemaPath: "#/properties/entries/items/properties/id/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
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
                              if (data1.clinicId !== void 0) {
                                let data3 = data1.clinicId;
                                const _errs9 = errors;
                                if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
                                  validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/clinicId", schemaPath: "#/properties/entries/items/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                  return false;
                                }
                                if (errors === _errs9) {
                                  if (typeof data3 == "number" && isFinite(data3)) {
                                    if (data3 > 9007199254740991 || isNaN(data3)) {
                                      validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/clinicId", schemaPath: "#/properties/entries/items/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                      return false;
                                    } else {
                                      if (data3 < 1 || isNaN(data3)) {
                                        validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/clinicId", schemaPath: "#/properties/entries/items/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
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
                                if (data1.actorKey !== void 0) {
                                  let data4 = data1.actorKey;
                                  const _errs11 = errors;
                                  if (errors === _errs11) {
                                    if (typeof data4 === "string") {
                                      if (!pattern0.test(data4)) {
                                        validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/actorKey", schemaPath: "#/properties/entries/items/properties/actorKey/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{64}$" }, message: 'must match pattern "^[a-f0-9]{64}$"' }];
                                        return false;
                                      }
                                    } else {
                                      validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/actorKey", schemaPath: "#/properties/entries/items/properties/actorKey/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                  }
                                  var valid2 = _errs11 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.status !== void 0) {
                                    let data5 = data1.status;
                                    const _errs13 = errors;
                                    if (typeof data5 !== "string") {
                                      validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/status", schemaPath: "#/properties/entries/items/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                      return false;
                                    }
                                    if (!(data5 === "active" || data5 === "paused")) {
                                      validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/status", schemaPath: "#/properties/entries/items/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.entries.items.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                      return false;
                                    }
                                    var valid2 = _errs13 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.reason !== void 0) {
                                      let data6 = data1.reason;
                                      const _errs15 = errors;
                                      if (typeof data6 !== "string") {
                                        validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/reason", schemaPath: "#/properties/entries/items/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                      if (!(data6 === "quality_review" || data6 === "owner_request" || data6 === "security_review" || data6 === "resolved")) {
                                        validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/reason", schemaPath: "#/properties/entries/items/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.entries.items.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                        return false;
                                      }
                                      var valid2 = _errs15 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.version !== void 0) {
                                        let data7 = data1.version;
                                        const _errs17 = errors;
                                        if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
                                          validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/version", schemaPath: "#/properties/entries/items/properties/version/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                          return false;
                                        }
                                        if (errors === _errs17) {
                                          if (typeof data7 == "number" && isFinite(data7)) {
                                            if (data7 > 9007199254740991 || isNaN(data7)) {
                                              validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/version", schemaPath: "#/properties/entries/items/properties/version/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                              return false;
                                            } else {
                                              if (data7 < 1 || isNaN(data7)) {
                                                validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/version", schemaPath: "#/properties/entries/items/properties/version/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                        var valid2 = _errs17 === errors;
                                      } else {
                                        var valid2 = true;
                                      }
                                      if (valid2) {
                                        if (data1.occurredAt !== void 0) {
                                          let data8 = data1.occurredAt;
                                          const _errs19 = errors;
                                          if (!(typeof data8 == "number" && (!(data8 % 1) && !isNaN(data8)) && isFinite(data8))) {
                                            validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/occurredAt", schemaPath: "#/properties/entries/items/properties/occurredAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                            return false;
                                          }
                                          if (errors === _errs19) {
                                            if (typeof data8 == "number" && isFinite(data8)) {
                                              if (data8 > 9007199254740991 || isNaN(data8)) {
                                                validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/occurredAt", schemaPath: "#/properties/entries/items/properties/occurredAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                return false;
                                              } else {
                                                if (data8 < 1 || isNaN(data8)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/entries/" + i0 + "/occurredAt", schemaPath: "#/properties/entries/items/properties/occurredAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                  return false;
                                                }
                                              }
                                            }
                                          }
                                          var valid2 = _errs19 === errors;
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
                      } else {
                        validate10.errors = [{ instancePath: instancePath + "/entries/" + i0, schemaPath: "#/properties/entries/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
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
                validate10.errors = [{ instancePath: instancePath + "/entries", schemaPath: "#/properties/entries/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.nextAfter !== void 0) {
              let data9 = data.nextAfter;
              const _errs21 = errors;
              if (!(typeof data9 == "number" && (!(data9 % 1) && !isNaN(data9)) && isFinite(data9)) && data9 !== null) {
                validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs21) {
                if (typeof data9 == "number" && isFinite(data9)) {
                  if (data9 > 9007199254740991 || isNaN(data9)) {
                    validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data9 < 1 || isNaN(data9)) {
                      validate10.errors = [{ instancePath: instancePath + "/nextAfter", schemaPath: "#/properties/nextAfter/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                      return false;
                    }
                  }
                }
              }
              var valid0 = _errs21 === errors;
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
  platform_audit_page_default as default,
  validate
};
