// Generated from spec/openapi.yaml. Do not edit.
// consultation-complete.mjs
var validate = validate10;
var consultation_complete_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["confirmComplete"], "properties": { "confirmComplete": { "type": "boolean", "enum": [true] } } };
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.confirmComplete === void 0 && (missing0 = "confirmComplete")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "confirmComplete")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.confirmComplete !== void 0) {
            let data0 = data.confirmComplete;
            if (typeof data0 !== "boolean") {
              validate10.errors = [{ instancePath: instancePath + "/confirmComplete", schemaPath: "#/properties/confirmComplete/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
              return false;
            }
            if (!(data0 === true)) {
              validate10.errors = [{ instancePath: instancePath + "/confirmComplete", schemaPath: "#/properties/confirmComplete/enum", keyword: "enum", params: { allowedValues: schema11.properties.confirmComplete.enum }, message: "must be equal to one of the allowed values" }];
              return false;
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
  consultation_complete_default as default,
  validate
};
