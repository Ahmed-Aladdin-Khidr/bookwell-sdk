// Generated from spec/openapi.yaml. Do not edit.
// push-configuration.mjs
var validate = validate10;
var push_configuration_default = validate10;
var pattern0 = new RegExp("^[A-Za-z0-9_-]{87}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.webAvailable === void 0 && (missing0 = "webAvailable") || data.androidAvailable === void 0 && (missing0 = "androidAvailable") || data.vapidPublicKey === void 0 && (missing0 = "vapidPublicKey")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "webAvailable" || key0 === "androidAvailable" || key0 === "vapidPublicKey")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.webAvailable !== void 0) {
            const _errs2 = errors;
            if (typeof data.webAvailable !== "boolean") {
              validate10.errors = [{ instancePath: instancePath + "/webAvailable", schemaPath: "#/properties/webAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
              return false;
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.androidAvailable !== void 0) {
              const _errs4 = errors;
              if (typeof data.androidAvailable !== "boolean") {
                validate10.errors = [{ instancePath: instancePath + "/androidAvailable", schemaPath: "#/properties/androidAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                return false;
              }
              var valid0 = _errs4 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.vapidPublicKey !== void 0) {
                let data2 = data.vapidPublicKey;
                const _errs6 = errors;
                if (typeof data2 !== "string" && data2 !== null) {
                  validate10.errors = [{ instancePath: instancePath + "/vapidPublicKey", schemaPath: "#/properties/vapidPublicKey/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
                if (errors === _errs6) {
                  if (typeof data2 === "string") {
                    if (!pattern0.test(data2)) {
                      validate10.errors = [{ instancePath: instancePath + "/vapidPublicKey", schemaPath: "#/properties/vapidPublicKey/pattern", keyword: "pattern", params: { pattern: "^[A-Za-z0-9_-]{87}$" }, message: 'must match pattern "^[A-Za-z0-9_-]{87}$"' }];
                      return false;
                    }
                  }
                }
                var valid0 = _errs6 === errors;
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
  push_configuration_default as default,
  validate
};
