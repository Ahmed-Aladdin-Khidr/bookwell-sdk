// Generated from spec/openapi.yaml. Do not edit.
// platform-overview.mjs
var validate = validate10;
var platform_overview_default = validate10;
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.registeredAccounts === void 0 && (missing0 = "registeredAccounts") || data.clinics === void 0 && (missing0 = "clinics") || data.publishedClinics === void 0 && (missing0 = "publishedClinics") || data.pausedClinics === void 0 && (missing0 = "pausedClinics") || data.scheduledAppointments === void 0 && (missing0 = "scheduledAppointments") || data.checkedInAppointments === void 0 && (missing0 = "checkedInAppointments") || data.usageEventsLast24Hours === void 0 && (missing0 = "usageEventsLast24Hours") || data.generatedAt === void 0 && (missing0 = "generatedAt")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "registeredAccounts" || key0 === "clinics" || key0 === "publishedClinics" || key0 === "pausedClinics" || key0 === "scheduledAppointments" || key0 === "checkedInAppointments" || key0 === "usageEventsLast24Hours" || key0 === "generatedAt")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.registeredAccounts !== void 0) {
            let data0 = data.registeredAccounts;
            const _errs2 = errors;
            if (!(typeof data0 == "number" && (!(data0 % 1) && !isNaN(data0)) && isFinite(data0))) {
              validate10.errors = [{ instancePath: instancePath + "/registeredAccounts", schemaPath: "#/properties/registeredAccounts/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
              return false;
            }
            if (errors === _errs2) {
              if (typeof data0 == "number" && isFinite(data0)) {
                if (data0 > 9007199254740991 || isNaN(data0)) {
                  validate10.errors = [{ instancePath: instancePath + "/registeredAccounts", schemaPath: "#/properties/registeredAccounts/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                  return false;
                } else {
                  if (data0 < 0 || isNaN(data0)) {
                    validate10.errors = [{ instancePath: instancePath + "/registeredAccounts", schemaPath: "#/properties/registeredAccounts/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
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
            if (data.clinics !== void 0) {
              let data1 = data.clinics;
              const _errs4 = errors;
              if (!(typeof data1 == "number" && (!(data1 % 1) && !isNaN(data1)) && isFinite(data1))) {
                validate10.errors = [{ instancePath: instancePath + "/clinics", schemaPath: "#/properties/clinics/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                return false;
              }
              if (errors === _errs4) {
                if (typeof data1 == "number" && isFinite(data1)) {
                  if (data1 > 9007199254740991 || isNaN(data1)) {
                    validate10.errors = [{ instancePath: instancePath + "/clinics", schemaPath: "#/properties/clinics/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                    return false;
                  } else {
                    if (data1 < 0 || isNaN(data1)) {
                      validate10.errors = [{ instancePath: instancePath + "/clinics", schemaPath: "#/properties/clinics/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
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
              if (data.publishedClinics !== void 0) {
                let data2 = data.publishedClinics;
                const _errs6 = errors;
                if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
                  validate10.errors = [{ instancePath: instancePath + "/publishedClinics", schemaPath: "#/properties/publishedClinics/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                  return false;
                }
                if (errors === _errs6) {
                  if (typeof data2 == "number" && isFinite(data2)) {
                    if (data2 > 9007199254740991 || isNaN(data2)) {
                      validate10.errors = [{ instancePath: instancePath + "/publishedClinics", schemaPath: "#/properties/publishedClinics/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                      return false;
                    } else {
                      if (data2 < 0 || isNaN(data2)) {
                        validate10.errors = [{ instancePath: instancePath + "/publishedClinics", schemaPath: "#/properties/publishedClinics/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                        return false;
                      }
                    }
                  }
                }
                var valid0 = _errs6 === errors;
              } else {
                var valid0 = true;
              }
              if (valid0) {
                if (data.pausedClinics !== void 0) {
                  let data3 = data.pausedClinics;
                  const _errs8 = errors;
                  if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
                    validate10.errors = [{ instancePath: instancePath + "/pausedClinics", schemaPath: "#/properties/pausedClinics/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                    return false;
                  }
                  if (errors === _errs8) {
                    if (typeof data3 == "number" && isFinite(data3)) {
                      if (data3 > 9007199254740991 || isNaN(data3)) {
                        validate10.errors = [{ instancePath: instancePath + "/pausedClinics", schemaPath: "#/properties/pausedClinics/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                        return false;
                      } else {
                        if (data3 < 0 || isNaN(data3)) {
                          validate10.errors = [{ instancePath: instancePath + "/pausedClinics", schemaPath: "#/properties/pausedClinics/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                          return false;
                        }
                      }
                    }
                  }
                  var valid0 = _errs8 === errors;
                } else {
                  var valid0 = true;
                }
                if (valid0) {
                  if (data.scheduledAppointments !== void 0) {
                    let data4 = data.scheduledAppointments;
                    const _errs10 = errors;
                    if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
                      validate10.errors = [{ instancePath: instancePath + "/scheduledAppointments", schemaPath: "#/properties/scheduledAppointments/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                      return false;
                    }
                    if (errors === _errs10) {
                      if (typeof data4 == "number" && isFinite(data4)) {
                        if (data4 > 9007199254740991 || isNaN(data4)) {
                          validate10.errors = [{ instancePath: instancePath + "/scheduledAppointments", schemaPath: "#/properties/scheduledAppointments/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                          return false;
                        } else {
                          if (data4 < 0 || isNaN(data4)) {
                            validate10.errors = [{ instancePath: instancePath + "/scheduledAppointments", schemaPath: "#/properties/scheduledAppointments/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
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
                    if (data.checkedInAppointments !== void 0) {
                      let data5 = data.checkedInAppointments;
                      const _errs12 = errors;
                      if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
                        validate10.errors = [{ instancePath: instancePath + "/checkedInAppointments", schemaPath: "#/properties/checkedInAppointments/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                        return false;
                      }
                      if (errors === _errs12) {
                        if (typeof data5 == "number" && isFinite(data5)) {
                          if (data5 > 9007199254740991 || isNaN(data5)) {
                            validate10.errors = [{ instancePath: instancePath + "/checkedInAppointments", schemaPath: "#/properties/checkedInAppointments/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                            return false;
                          } else {
                            if (data5 < 0 || isNaN(data5)) {
                              validate10.errors = [{ instancePath: instancePath + "/checkedInAppointments", schemaPath: "#/properties/checkedInAppointments/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                              return false;
                            }
                          }
                        }
                      }
                      var valid0 = _errs12 === errors;
                    } else {
                      var valid0 = true;
                    }
                    if (valid0) {
                      if (data.usageEventsLast24Hours !== void 0) {
                        let data6 = data.usageEventsLast24Hours;
                        const _errs14 = errors;
                        if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
                          validate10.errors = [{ instancePath: instancePath + "/usageEventsLast24Hours", schemaPath: "#/properties/usageEventsLast24Hours/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                          return false;
                        }
                        if (errors === _errs14) {
                          if (typeof data6 == "number" && isFinite(data6)) {
                            if (data6 > 9007199254740991 || isNaN(data6)) {
                              validate10.errors = [{ instancePath: instancePath + "/usageEventsLast24Hours", schemaPath: "#/properties/usageEventsLast24Hours/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                              return false;
                            } else {
                              if (data6 < 0 || isNaN(data6)) {
                                validate10.errors = [{ instancePath: instancePath + "/usageEventsLast24Hours", schemaPath: "#/properties/usageEventsLast24Hours/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                                return false;
                              }
                            }
                          }
                        }
                        var valid0 = _errs14 === errors;
                      } else {
                        var valid0 = true;
                      }
                      if (valid0) {
                        if (data.generatedAt !== void 0) {
                          let data7 = data.generatedAt;
                          const _errs16 = errors;
                          if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
                            validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                            return false;
                          }
                          if (errors === _errs16) {
                            if (typeof data7 == "number" && isFinite(data7)) {
                              if (data7 > 9007199254740991 || isNaN(data7)) {
                                validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                return false;
                              } else {
                                if (data7 < 1 || isNaN(data7)) {
                                  validate10.errors = [{ instancePath: instancePath + "/generatedAt", schemaPath: "#/properties/generatedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                  return false;
                                }
                              }
                            }
                          }
                          var valid0 = _errs16 === errors;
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
    } else {
      validate10.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
      return false;
    }
  }
  validate10.errors = vErrors;
  return errors === 0;
}
export {
  platform_overview_default as default,
  validate
};
