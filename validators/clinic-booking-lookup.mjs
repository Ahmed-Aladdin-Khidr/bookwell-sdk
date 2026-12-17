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

// clinic-booking-lookup.mjs
var validate = validate10;
var clinic_booking_lookup_default = validate10;
var schema11 = { "type": "object", "additionalProperties": false, "required": ["appointments", "officeAppointments", "truncated"], "properties": { "appointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["appointment", "patient"], "properties": { "appointment": { "type": "object", "additionalProperties": false, "required": ["id", "slotId", "clinic", "practitioner", "startsAt", "endsAt", "kind", "status", "practitionerAvailable"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinic": { "type": "object", "additionalProperties": false, "description": "Deliberate public contact/location snapshot at booking, never the private workspace/account profile.", "required": ["clinicId", "slug", "name", "nameAr", "location", "locationAr", "publicPhone", "publicEmail", "timezone"], "properties": { "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slug": { "type": "string", "pattern": "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, "name": { "type": "string", "minLength": 2, "maxLength": 100 }, "nameAr": { "type": "string", "maxLength": 100 }, "location": { "type": "string", "minLength": 2, "maxLength": 160 }, "locationAr": { "type": "string", "maxLength": 160 }, "publicPhone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" }, "additionalPublicPhones": { "type": "array", "maxItems": 4, "uniqueItems": true, "description": "Optional additional owner-published clinic numbers. The legacy publicPhone stays the primary number; absent means unchanged on older profile writes.", "items": { "type": "string", "minLength": 1, "maxLength": 30, "pattern": "^(?=.*[0-9])[0-9+() .-]+$" } }, "publicEmail": { "type": "string", "maxLength": 254, "pattern": "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, "timezone": { "type": "string", "minLength": 1, "maxLength": 100 } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "kind": { "type": "string", "enum": ["clinic", "video"] }, "status": { "type": "string", "description": "Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged.", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "arrivalRequestedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First patient arrival request; optional for pre-arrival API compatibility." }, "checkedInAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First staff-confirmed physical arrival; optional for pre-arrival API compatibility." }, "practitionerAvailable": { "type": "boolean", "description": "Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared." }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "nullable": true, "minimum": 1, "maximum": 9007199254740991, "description": "First clinic booking confirmation, distinct from physical arrival. Missing/null means reserved without recorded clinic confirmation." }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } } }, "patient": { "type": "object", "additionalProperties": false, "required": ["name", "email", "phone"], "properties": { "name": { "type": "string", "maxLength": 100 }, "email": { "type": "string", "minLength": 3, "maxLength": 254, "pattern": "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, "phone": { "type": "string", "maxLength": 30, "pattern": "^[0-9+() .-]*$" } } }, "canManageConsultation": { "type": "boolean", "description": "Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions." }, "canConfirmBooking": { "type": "boolean", "description": "Current owner/office-assistant capability hint; server rechecks all writes." }, "canRejectBooking": { "type": "boolean" }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true } } } }, "officeAppointments": { "type": "array", "maxItems": 50, "items": { "type": "object", "additionalProperties": false, "required": ["id", "clinicId", "slotId", "source", "contact", "practitioner", "startsAt", "endsAt", "timezone", "status", "bookingConfirmedAt", "checkedInAt", "canManageConsultation"], "properties": { "id": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "clinicId": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "slotId": { "type": "string", "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, "source": { "type": "string", "enum": ["office", "walk_in"] }, "contact": { "type": "object", "additionalProperties": false, "required": ["name", "phone"], "properties": { "name": { "type": "string", "minLength": 1, "maxLength": 100, "pattern": "\\S" }, "phone": { "type": "string", "minLength": 8, "maxLength": 16, "pattern": "^\\+[1-9][0-9]{6,14}$", "description": "Private clinic contact, never AI context or analytics. No SMS ownership verification in early access." } } }, "practitioner": { "type": "object", "additionalProperties": false, "required": ["publicName", "publicNameAr"], "properties": { "publicName": { "type": "string", "minLength": 2, "maxLength": 100 }, "publicNameAr": { "type": "string", "maxLength": 100 } } }, "startsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "endsAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "timezone": { "type": "string", "maxLength": 64 }, "status": { "type": "string", "enum": ["scheduled", "checked_in", "in_consultation", "completed", "cancelled", "no_show"] }, "bookingConfirmedAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "checkedInAt": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991, "nullable": true }, "queueRank": { "type": "integer", "format": "int64", "minimum": -9007199254740991, "maximum": 9007199254740991, "nullable": true }, "canManageConsultation": { "type": "boolean" }, "cancellation": { "type": "object", "additionalProperties": false, "required": ["reason", "at", "phoneFollowUpRequired"], "properties": { "reason": { "type": "string", "enum": ["clinic_rejected", "slot_reassigned"] }, "at": { "type": "integer", "format": "int64", "minimum": 1, "maximum": 9007199254740991 }, "phoneFollowUpRequired": { "type": "boolean" } } } }, "description": "Private clinic-owned office/walk-in record. It is not a Firebase user, a patient-owned appointment or a public queue entry." } }, "truncated": { "type": "boolean" } }, "description": "Current-clinic, staff-authorized active bookings only. Exact contact lookup is in the POST body, never URLs or analytics." };
var func2 = Object.prototype.hasOwnProperty;
var func4 = require_ucs2length().default;
var pattern0 = new RegExp("^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$", "u");
var pattern2 = new RegExp("^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", "u");
var pattern3 = new RegExp("^[0-9+() .-]*$", "u");
var pattern4 = new RegExp("^(?=.*[0-9])[0-9+() .-]+$", "u");
var pattern5 = new RegExp("^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$", "u");
var pattern6 = new RegExp("^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$", "u");
var pattern10 = new RegExp("\\S", "u");
var pattern11 = new RegExp("^\\+[1-9][0-9]{6,14}$", "u");
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
  let vErrors = null;
  let errors = 0;
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.appointments === void 0 && (missing0 = "appointments") || data.officeAppointments === void 0 && (missing0 = "officeAppointments") || data.truncated === void 0 && (missing0 = "truncated")) {
        validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "appointments" || key0 === "officeAppointments" || key0 === "truncated")) {
            validate10.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.appointments !== void 0) {
            let data0 = data.appointments;
            const _errs2 = errors;
            if (errors === _errs2) {
              if (Array.isArray(data0)) {
                if (data0.length > 50) {
                  validate10.errors = [{ instancePath: instancePath + "/appointments", schemaPath: "#/properties/appointments/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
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
                        if (data1.appointment === void 0 && (missing1 = "appointment") || data1.patient === void 0 && (missing1 = "patient")) {
                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                          return false;
                        } else {
                          const _errs6 = errors;
                          for (const key1 in data1) {
                            if (!(key1 === "appointment" || key1 === "patient" || key1 === "canManageConsultation" || key1 === "canConfirmBooking" || key1 === "canRejectBooking" || key1 === "queueRank")) {
                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                              return false;
                              break;
                            }
                          }
                          if (_errs6 === errors) {
                            if (data1.appointment !== void 0) {
                              let data2 = data1.appointment;
                              const _errs7 = errors;
                              if (errors === _errs7) {
                                if (data2 && typeof data2 == "object" && !Array.isArray(data2)) {
                                  let missing2;
                                  if (data2.id === void 0 && (missing2 = "id") || data2.slotId === void 0 && (missing2 = "slotId") || data2.clinic === void 0 && (missing2 = "clinic") || data2.practitioner === void 0 && (missing2 = "practitioner") || data2.startsAt === void 0 && (missing2 = "startsAt") || data2.endsAt === void 0 && (missing2 = "endsAt") || data2.kind === void 0 && (missing2 = "kind") || data2.status === void 0 && (missing2 = "status") || data2.practitionerAvailable === void 0 && (missing2 = "practitionerAvailable")) {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                    return false;
                                  } else {
                                    const _errs9 = errors;
                                    for (const key2 in data2) {
                                      if (!func2.call(schema11.properties.appointments.items.properties.appointment.properties, key2)) {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                        return false;
                                        break;
                                      }
                                    }
                                    if (_errs9 === errors) {
                                      if (data2.id !== void 0) {
                                        let data3 = data2.id;
                                        const _errs10 = errors;
                                        if (errors === _errs10) {
                                          if (typeof data3 === "string") {
                                            if (!pattern0.test(data3)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/id", schemaPath: "#/properties/appointments/items/properties/appointment/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                              return false;
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/id", schemaPath: "#/properties/appointments/items/properties/appointment/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                          }
                                        }
                                        var valid3 = _errs10 === errors;
                                      } else {
                                        var valid3 = true;
                                      }
                                      if (valid3) {
                                        if (data2.slotId !== void 0) {
                                          let data4 = data2.slotId;
                                          const _errs12 = errors;
                                          if (errors === _errs12) {
                                            if (typeof data4 === "string") {
                                              if (!pattern0.test(data4)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/slotId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/slotId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid3 = _errs12 === errors;
                                        } else {
                                          var valid3 = true;
                                        }
                                        if (valid3) {
                                          if (data2.clinic !== void 0) {
                                            let data5 = data2.clinic;
                                            const _errs14 = errors;
                                            if (errors === _errs14) {
                                              if (data5 && typeof data5 == "object" && !Array.isArray(data5)) {
                                                let missing3;
                                                if (data5.clinicId === void 0 && (missing3 = "clinicId") || data5.slug === void 0 && (missing3 = "slug") || data5.name === void 0 && (missing3 = "name") || data5.nameAr === void 0 && (missing3 = "nameAr") || data5.location === void 0 && (missing3 = "location") || data5.locationAr === void 0 && (missing3 = "locationAr") || data5.publicPhone === void 0 && (missing3 = "publicPhone") || data5.publicEmail === void 0 && (missing3 = "publicEmail") || data5.timezone === void 0 && (missing3 = "timezone")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                                  return false;
                                                } else {
                                                  const _errs16 = errors;
                                                  for (const key3 in data5) {
                                                    if (!func2.call(schema11.properties.appointments.items.properties.appointment.properties.clinic.properties, key3)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" }];
                                                      return false;
                                                      break;
                                                    }
                                                  }
                                                  if (_errs16 === errors) {
                                                    if (data5.clinicId !== void 0) {
                                                      let data6 = data5.clinicId;
                                                      const _errs17 = errors;
                                                      if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs17) {
                                                        if (typeof data6 == "number" && isFinite(data6)) {
                                                          if (data6 > 9007199254740991 || isNaN(data6)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                            return false;
                                                          } else {
                                                            if (data6 < 1 || isNaN(data6)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/clinicId", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      }
                                                      var valid4 = _errs17 === errors;
                                                    } else {
                                                      var valid4 = true;
                                                    }
                                                    if (valid4) {
                                                      if (data5.slug !== void 0) {
                                                        let data7 = data5.slug;
                                                        const _errs19 = errors;
                                                        if (errors === _errs19) {
                                                          if (typeof data7 === "string") {
                                                            if (!pattern2.test(data7)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/slug", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/slug/pattern", keyword: "pattern", params: { pattern: "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$" }, message: 'must match pattern "^clinic-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$"' }];
                                                              return false;
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/slug", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/slug/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid4 = _errs19 === errors;
                                                      } else {
                                                        var valid4 = true;
                                                      }
                                                      if (valid4) {
                                                        if (data5.name !== void 0) {
                                                          let data8 = data5.name;
                                                          const _errs21 = errors;
                                                          if (errors === _errs21) {
                                                            if (typeof data8 === "string") {
                                                              if (func4(data8) > 100) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                return false;
                                                              } else {
                                                                if (func4(data8) < 2) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                  return false;
                                                                }
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/name", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid4 = _errs21 === errors;
                                                        } else {
                                                          var valid4 = true;
                                                        }
                                                        if (valid4) {
                                                          if (data5.nameAr !== void 0) {
                                                            let data9 = data5.nameAr;
                                                            const _errs23 = errors;
                                                            if (errors === _errs23) {
                                                              if (typeof data9 === "string") {
                                                                if (func4(data9) > 100) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/nameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                  return false;
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/nameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/nameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid4 = _errs23 === errors;
                                                          } else {
                                                            var valid4 = true;
                                                          }
                                                          if (valid4) {
                                                            if (data5.location !== void 0) {
                                                              let data10 = data5.location;
                                                              const _errs25 = errors;
                                                              if (errors === _errs25) {
                                                                if (typeof data10 === "string") {
                                                                  if (func4(data10) > 160) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                                    return false;
                                                                  } else {
                                                                    if (func4(data10) < 2) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                } else {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/location", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/location/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                  return false;
                                                                }
                                                              }
                                                              var valid4 = _errs25 === errors;
                                                            } else {
                                                              var valid4 = true;
                                                            }
                                                            if (valid4) {
                                                              if (data5.locationAr !== void 0) {
                                                                let data11 = data5.locationAr;
                                                                const _errs27 = errors;
                                                                if (errors === _errs27) {
                                                                  if (typeof data11 === "string") {
                                                                    if (func4(data11) > 160) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/locationAr/maxLength", keyword: "maxLength", params: { limit: 160 }, message: "must NOT have more than 160 characters" }];
                                                                      return false;
                                                                    }
                                                                  } else {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/locationAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/locationAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                  }
                                                                }
                                                                var valid4 = _errs27 === errors;
                                                              } else {
                                                                var valid4 = true;
                                                              }
                                                              if (valid4) {
                                                                if (data5.publicPhone !== void 0) {
                                                                  let data12 = data5.publicPhone;
                                                                  const _errs29 = errors;
                                                                  if (errors === _errs29) {
                                                                    if (typeof data12 === "string") {
                                                                      if (func4(data12) > 30) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                                        return false;
                                                                      } else {
                                                                        if (!pattern3.test(data12)) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                    } else {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicPhone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicPhone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                  var valid4 = _errs29 === errors;
                                                                } else {
                                                                  var valid4 = true;
                                                                }
                                                                if (valid4) {
                                                                  if (data5.additionalPublicPhones !== void 0) {
                                                                    let data13 = data5.additionalPublicPhones;
                                                                    const _errs31 = errors;
                                                                    if (errors === _errs31) {
                                                                      if (Array.isArray(data13)) {
                                                                        if (data13.length > 4) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/maxItems", keyword: "maxItems", params: { limit: 4 }, message: "must NOT have more than 4 items" }];
                                                                          return false;
                                                                        } else {
                                                                          var valid5 = true;
                                                                          const len1 = data13.length;
                                                                          for (let i1 = 0; i1 < len1; i1++) {
                                                                            let data14 = data13[i1];
                                                                            const _errs33 = errors;
                                                                            if (errors === _errs33) {
                                                                              if (typeof data14 === "string") {
                                                                                if (func4(data14) > 30) {
                                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                                                  return false;
                                                                                } else {
                                                                                  if (func4(data14) < 1) {
                                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                    return false;
                                                                                  } else {
                                                                                    if (!pattern4.test(data14)) {
                                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/pattern", keyword: "pattern", params: { pattern: "^(?=.*[0-9])[0-9+() .-]+$" }, message: 'must match pattern "^(?=.*[0-9])[0-9+() .-]+$"' }];
                                                                                      return false;
                                                                                    }
                                                                                  }
                                                                                }
                                                                              } else {
                                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones/" + i1, schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                              }
                                                                            }
                                                                            var valid5 = _errs33 === errors;
                                                                            if (!valid5) {
                                                                              break;
                                                                            }
                                                                          }
                                                                          if (valid5) {
                                                                            let i2 = data13.length;
                                                                            let j0;
                                                                            if (i2 > 1) {
                                                                              const indices0 = {};
                                                                              for (; i2--; ) {
                                                                                let item0 = data13[i2];
                                                                                if (typeof item0 !== "string") {
                                                                                  continue;
                                                                                }
                                                                                if (typeof indices0[item0] == "number") {
                                                                                  j0 = indices0[item0];
                                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/uniqueItems", keyword: "uniqueItems", params: { i: i2, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i2 + " are identical)" }];
                                                                                  return false;
                                                                                  break;
                                                                                }
                                                                                indices0[item0] = i2;
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                      } else {
                                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/additionalPublicPhones", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/additionalPublicPhones/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                        return false;
                                                                      }
                                                                    }
                                                                    var valid4 = _errs31 === errors;
                                                                  } else {
                                                                    var valid4 = true;
                                                                  }
                                                                  if (valid4) {
                                                                    if (data5.publicEmail !== void 0) {
                                                                      let data15 = data5.publicEmail;
                                                                      const _errs35 = errors;
                                                                      if (errors === _errs35) {
                                                                        if (typeof data15 === "string") {
                                                                          if (func4(data15) > 254) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                                            return false;
                                                                          } else {
                                                                            if (!pattern5.test(data15)) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/pattern", keyword: "pattern", params: { pattern: "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$" }, message: 'must match pattern "^(?:$|[^\\s@]+@(?=[^\\s@].*\\.[^\\s@])[^\\s@]+)$"' }];
                                                                              return false;
                                                                            }
                                                                          }
                                                                        } else {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/publicEmail", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/publicEmail/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                          return false;
                                                                        }
                                                                      }
                                                                      var valid4 = _errs35 === errors;
                                                                    } else {
                                                                      var valid4 = true;
                                                                    }
                                                                    if (valid4) {
                                                                      if (data5.timezone !== void 0) {
                                                                        let data16 = data5.timezone;
                                                                        const _errs37 = errors;
                                                                        if (errors === _errs37) {
                                                                          if (typeof data16 === "string") {
                                                                            if (func4(data16) > 100) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                              return false;
                                                                            } else {
                                                                              if (func4(data16) < 1) {
                                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                return false;
                                                                              }
                                                                            }
                                                                          } else {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic/timezone", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                            return false;
                                                                          }
                                                                        }
                                                                        var valid4 = _errs37 === errors;
                                                                      } else {
                                                                        var valid4 = true;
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
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/clinic", schemaPath: "#/properties/appointments/items/properties/appointment/properties/clinic/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                              }
                                            }
                                            var valid3 = _errs14 === errors;
                                          } else {
                                            var valid3 = true;
                                          }
                                          if (valid3) {
                                            if (data2.practitioner !== void 0) {
                                              let data17 = data2.practitioner;
                                              const _errs39 = errors;
                                              if (errors === _errs39) {
                                                if (data17 && typeof data17 == "object" && !Array.isArray(data17)) {
                                                  let missing4;
                                                  if (data17.publicName === void 0 && (missing4 = "publicName") || data17.publicNameAr === void 0 && (missing4 = "publicNameAr")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                    return false;
                                                  } else {
                                                    const _errs41 = errors;
                                                    for (const key4 in data17) {
                                                      if (!(key4 === "publicName" || key4 === "publicNameAr")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" }];
                                                        return false;
                                                        break;
                                                      }
                                                    }
                                                    if (_errs41 === errors) {
                                                      if (data17.publicName !== void 0) {
                                                        let data18 = data17.publicName;
                                                        const _errs42 = errors;
                                                        if (errors === _errs42) {
                                                          if (typeof data18 === "string") {
                                                            if (func4(data18) > 100) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                              return false;
                                                            } else {
                                                              if (func4(data18) < 2) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                                return false;
                                                              }
                                                            }
                                                          } else {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicName", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                          }
                                                        }
                                                        var valid7 = _errs42 === errors;
                                                      } else {
                                                        var valid7 = true;
                                                      }
                                                      if (valid7) {
                                                        if (data17.publicNameAr !== void 0) {
                                                          let data19 = data17.publicNameAr;
                                                          const _errs44 = errors;
                                                          if (errors === _errs44) {
                                                            if (typeof data19 === "string") {
                                                              if (func4(data19) > 100) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                                return false;
                                                              }
                                                            } else {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner/publicNameAr", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                              return false;
                                                            }
                                                          }
                                                          var valid7 = _errs44 === errors;
                                                        } else {
                                                          var valid7 = true;
                                                        }
                                                      }
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitioner", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                  return false;
                                                }
                                              }
                                              var valid3 = _errs39 === errors;
                                            } else {
                                              var valid3 = true;
                                            }
                                            if (valid3) {
                                              if (data2.startsAt !== void 0) {
                                                let data20 = data2.startsAt;
                                                const _errs46 = errors;
                                                if (!(typeof data20 == "number" && (!(data20 % 1) && !isNaN(data20)) && isFinite(data20))) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                  return false;
                                                }
                                                if (errors === _errs46) {
                                                  if (typeof data20 == "number" && isFinite(data20)) {
                                                    if (data20 > 9007199254740991 || isNaN(data20)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                      return false;
                                                    } else {
                                                      if (data20 < 1 || isNaN(data20)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/startsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                        return false;
                                                      }
                                                    }
                                                  }
                                                }
                                                var valid3 = _errs46 === errors;
                                              } else {
                                                var valid3 = true;
                                              }
                                              if (valid3) {
                                                if (data2.endsAt !== void 0) {
                                                  let data21 = data2.endsAt;
                                                  const _errs48 = errors;
                                                  if (!(typeof data21 == "number" && (!(data21 % 1) && !isNaN(data21)) && isFinite(data21))) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                    return false;
                                                  }
                                                  if (errors === _errs48) {
                                                    if (typeof data21 == "number" && isFinite(data21)) {
                                                      if (data21 > 9007199254740991 || isNaN(data21)) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                        return false;
                                                      } else {
                                                        if (data21 < 1 || isNaN(data21)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/endsAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                          return false;
                                                        }
                                                      }
                                                    }
                                                  }
                                                  var valid3 = _errs48 === errors;
                                                } else {
                                                  var valid3 = true;
                                                }
                                                if (valid3) {
                                                  if (data2.kind !== void 0) {
                                                    let data22 = data2.kind;
                                                    const _errs50 = errors;
                                                    if (typeof data22 !== "string") {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/kind", schemaPath: "#/properties/appointments/items/properties/appointment/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                    if (!(data22 === "clinic" || data22 === "video")) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/kind", schemaPath: "#/properties/appointments/items/properties/appointment/properties/kind/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.kind.enum }, message: "must be equal to one of the allowed values" }];
                                                      return false;
                                                    }
                                                    var valid3 = _errs50 === errors;
                                                  } else {
                                                    var valid3 = true;
                                                  }
                                                  if (valid3) {
                                                    if (data2.status !== void 0) {
                                                      let data23 = data2.status;
                                                      const _errs52 = errors;
                                                      if (typeof data23 !== "string") {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/status", schemaPath: "#/properties/appointments/items/properties/appointment/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                      if (!(data23 === "scheduled" || data23 === "checked_in" || data23 === "in_consultation" || data23 === "completed" || data23 === "cancelled" || data23 === "no_show")) {
                                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/status", schemaPath: "#/properties/appointments/items/properties/appointment/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                                        return false;
                                                      }
                                                      var valid3 = _errs52 === errors;
                                                    } else {
                                                      var valid3 = true;
                                                    }
                                                    if (valid3) {
                                                      if (data2.arrivalRequestedAt !== void 0) {
                                                        let data24 = data2.arrivalRequestedAt;
                                                        const _errs54 = errors;
                                                        if (!(typeof data24 == "number" && (!(data24 % 1) && !isNaN(data24)) && isFinite(data24)) && data24 !== null) {
                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                          return false;
                                                        }
                                                        if (errors === _errs54) {
                                                          if (typeof data24 == "number" && isFinite(data24)) {
                                                            if (data24 > 9007199254740991 || isNaN(data24)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                              return false;
                                                            } else {
                                                              if (data24 < 1 || isNaN(data24)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/arrivalRequestedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/arrivalRequestedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                return false;
                                                              }
                                                            }
                                                          }
                                                        }
                                                        var valid3 = _errs54 === errors;
                                                      } else {
                                                        var valid3 = true;
                                                      }
                                                      if (valid3) {
                                                        if (data2.checkedInAt !== void 0) {
                                                          let data25 = data2.checkedInAt;
                                                          const _errs57 = errors;
                                                          if (!(typeof data25 == "number" && (!(data25 % 1) && !isNaN(data25)) && isFinite(data25)) && data25 !== null) {
                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                            return false;
                                                          }
                                                          if (errors === _errs57) {
                                                            if (typeof data25 == "number" && isFinite(data25)) {
                                                              if (data25 > 9007199254740991 || isNaN(data25)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                return false;
                                                              } else {
                                                                if (data25 < 1 || isNaN(data25)) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/checkedInAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                  return false;
                                                                }
                                                              }
                                                            }
                                                          }
                                                          var valid3 = _errs57 === errors;
                                                        } else {
                                                          var valid3 = true;
                                                        }
                                                        if (valid3) {
                                                          if (data2.practitionerAvailable !== void 0) {
                                                            const _errs60 = errors;
                                                            if (typeof data2.practitionerAvailable !== "boolean") {
                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/practitionerAvailable", schemaPath: "#/properties/appointments/items/properties/appointment/properties/practitionerAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                              return false;
                                                            }
                                                            var valid3 = _errs60 === errors;
                                                          } else {
                                                            var valid3 = true;
                                                          }
                                                          if (valid3) {
                                                            if (data2.bookingConfirmedAt !== void 0) {
                                                              let data27 = data2.bookingConfirmedAt;
                                                              const _errs62 = errors;
                                                              if (!(typeof data27 == "number" && (!(data27 % 1) && !isNaN(data27)) && isFinite(data27)) && data27 !== null) {
                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                return false;
                                                              }
                                                              if (errors === _errs62) {
                                                                if (typeof data27 == "number" && isFinite(data27)) {
                                                                  if (data27 > 9007199254740991 || isNaN(data27)) {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                    return false;
                                                                  } else {
                                                                    if (data27 < 1 || isNaN(data27)) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/bookingConfirmedAt", schemaPath: "#/properties/appointments/items/properties/appointment/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                      return false;
                                                                    }
                                                                  }
                                                                }
                                                              }
                                                              var valid3 = _errs62 === errors;
                                                            } else {
                                                              var valid3 = true;
                                                            }
                                                            if (valid3) {
                                                              if (data2.cancellation !== void 0) {
                                                                let data28 = data2.cancellation;
                                                                const _errs65 = errors;
                                                                if (errors === _errs65) {
                                                                  if (data28 && typeof data28 == "object" && !Array.isArray(data28)) {
                                                                    let missing5;
                                                                    if (data28.reason === void 0 && (missing5 = "reason") || data28.at === void 0 && (missing5 = "at") || data28.phoneFollowUpRequired === void 0 && (missing5 = "phoneFollowUpRequired")) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" }];
                                                                      return false;
                                                                    } else {
                                                                      const _errs67 = errors;
                                                                      for (const key5 in data28) {
                                                                        if (!(key5 === "reason" || key5 === "at" || key5 === "phoneFollowUpRequired")) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" }];
                                                                          return false;
                                                                          break;
                                                                        }
                                                                      }
                                                                      if (_errs67 === errors) {
                                                                        if (data28.reason !== void 0) {
                                                                          let data29 = data28.reason;
                                                                          const _errs68 = errors;
                                                                          if (typeof data29 !== "string") {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                            return false;
                                                                          }
                                                                          if (!(data29 === "clinic_rejected" || data29 === "slot_reassigned")) {
                                                                            validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/reason", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.appointments.items.properties.appointment.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                                            return false;
                                                                          }
                                                                          var valid8 = _errs68 === errors;
                                                                        } else {
                                                                          var valid8 = true;
                                                                        }
                                                                        if (valid8) {
                                                                          if (data28.at !== void 0) {
                                                                            let data30 = data28.at;
                                                                            const _errs70 = errors;
                                                                            if (!(typeof data30 == "number" && (!(data30 % 1) && !isNaN(data30)) && isFinite(data30))) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                              return false;
                                                                            }
                                                                            if (errors === _errs70) {
                                                                              if (typeof data30 == "number" && isFinite(data30)) {
                                                                                if (data30 > 9007199254740991 || isNaN(data30)) {
                                                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                                  return false;
                                                                                } else {
                                                                                  if (data30 < 1 || isNaN(data30)) {
                                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/at", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                                    return false;
                                                                                  }
                                                                                }
                                                                              }
                                                                            }
                                                                            var valid8 = _errs70 === errors;
                                                                          } else {
                                                                            var valid8 = true;
                                                                          }
                                                                          if (valid8) {
                                                                            if (data28.phoneFollowUpRequired !== void 0) {
                                                                              const _errs72 = errors;
                                                                              if (typeof data28.phoneFollowUpRequired !== "boolean") {
                                                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                return false;
                                                                              }
                                                                              var valid8 = _errs72 === errors;
                                                                            } else {
                                                                              var valid8 = true;
                                                                            }
                                                                          }
                                                                        }
                                                                      }
                                                                    }
                                                                  } else {
                                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment/cancellation", schemaPath: "#/properties/appointments/items/properties/appointment/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                    return false;
                                                                  }
                                                                }
                                                                var valid3 = _errs65 === errors;
                                                              } else {
                                                                var valid3 = true;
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
                                    }
                                  }
                                } else {
                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/appointment", schemaPath: "#/properties/appointments/items/properties/appointment/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                  return false;
                                }
                              }
                              var valid2 = _errs7 === errors;
                            } else {
                              var valid2 = true;
                            }
                            if (valid2) {
                              if (data1.patient !== void 0) {
                                let data32 = data1.patient;
                                const _errs74 = errors;
                                if (errors === _errs74) {
                                  if (data32 && typeof data32 == "object" && !Array.isArray(data32)) {
                                    let missing6;
                                    if (data32.name === void 0 && (missing6 = "name") || data32.email === void 0 && (missing6 = "email") || data32.phone === void 0 && (missing6 = "phone")) {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/required", keyword: "required", params: { missingProperty: missing6 }, message: "must have required property '" + missing6 + "'" }];
                                      return false;
                                    } else {
                                      const _errs76 = errors;
                                      for (const key6 in data32) {
                                        if (!(key6 === "name" || key6 === "email" || key6 === "phone")) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key6 }, message: "must NOT have additional properties" }];
                                          return false;
                                          break;
                                        }
                                      }
                                      if (_errs76 === errors) {
                                        if (data32.name !== void 0) {
                                          let data33 = data32.name;
                                          const _errs77 = errors;
                                          if (errors === _errs77) {
                                            if (typeof data33 === "string") {
                                              if (func4(data33) > 100) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/name", schemaPath: "#/properties/appointments/items/properties/patient/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                return false;
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/name", schemaPath: "#/properties/appointments/items/properties/patient/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                              return false;
                                            }
                                          }
                                          var valid9 = _errs77 === errors;
                                        } else {
                                          var valid9 = true;
                                        }
                                        if (valid9) {
                                          if (data32.email !== void 0) {
                                            let data34 = data32.email;
                                            const _errs79 = errors;
                                            if (errors === _errs79) {
                                              if (typeof data34 === "string") {
                                                if (func4(data34) > 254) {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/maxLength", keyword: "maxLength", params: { limit: 254 }, message: "must NOT have more than 254 characters" }];
                                                  return false;
                                                } else {
                                                  if (func4(data34) < 3) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/minLength", keyword: "minLength", params: { limit: 3 }, message: "must NOT have fewer than 3 characters" }];
                                                    return false;
                                                  } else {
                                                    if (!pattern6.test(data34)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/pattern", keyword: "pattern", params: { pattern: "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$" }, message: 'must match pattern "^[^\\s@<>]+@(?=[^\\s@<>].*\\.[^\\s@<>])[^\\s@<>]+$"' }];
                                                      return false;
                                                    }
                                                  }
                                                }
                                              } else {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/email", schemaPath: "#/properties/appointments/items/properties/patient/properties/email/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                              }
                                            }
                                            var valid9 = _errs79 === errors;
                                          } else {
                                            var valid9 = true;
                                          }
                                          if (valid9) {
                                            if (data32.phone !== void 0) {
                                              let data35 = data32.phone;
                                              const _errs81 = errors;
                                              if (errors === _errs81) {
                                                if (typeof data35 === "string") {
                                                  if (func4(data35) > 30) {
                                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/maxLength", keyword: "maxLength", params: { limit: 30 }, message: "must NOT have more than 30 characters" }];
                                                    return false;
                                                  } else {
                                                    if (!pattern3.test(data35)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/pattern", keyword: "pattern", params: { pattern: "^[0-9+() .-]*$" }, message: 'must match pattern "^[0-9+() .-]*$"' }];
                                                      return false;
                                                    }
                                                  }
                                                } else {
                                                  validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient/phone", schemaPath: "#/properties/appointments/items/properties/patient/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                  return false;
                                                }
                                              }
                                              var valid9 = _errs81 === errors;
                                            } else {
                                              var valid9 = true;
                                            }
                                          }
                                        }
                                      }
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/patient", schemaPath: "#/properties/appointments/items/properties/patient/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                    return false;
                                  }
                                }
                                var valid2 = _errs74 === errors;
                              } else {
                                var valid2 = true;
                              }
                              if (valid2) {
                                if (data1.canManageConsultation !== void 0) {
                                  const _errs83 = errors;
                                  if (typeof data1.canManageConsultation !== "boolean") {
                                    validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canManageConsultation", schemaPath: "#/properties/appointments/items/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                    return false;
                                  }
                                  var valid2 = _errs83 === errors;
                                } else {
                                  var valid2 = true;
                                }
                                if (valid2) {
                                  if (data1.canConfirmBooking !== void 0) {
                                    const _errs85 = errors;
                                    if (typeof data1.canConfirmBooking !== "boolean") {
                                      validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canConfirmBooking", schemaPath: "#/properties/appointments/items/properties/canConfirmBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                      return false;
                                    }
                                    var valid2 = _errs85 === errors;
                                  } else {
                                    var valid2 = true;
                                  }
                                  if (valid2) {
                                    if (data1.canRejectBooking !== void 0) {
                                      const _errs87 = errors;
                                      if (typeof data1.canRejectBooking !== "boolean") {
                                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/canRejectBooking", schemaPath: "#/properties/appointments/items/properties/canRejectBooking/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                        return false;
                                      }
                                      var valid2 = _errs87 === errors;
                                    } else {
                                      var valid2 = true;
                                    }
                                    if (valid2) {
                                      if (data1.queueRank !== void 0) {
                                        let data39 = data1.queueRank;
                                        const _errs89 = errors;
                                        if (!(typeof data39 == "number" && (!(data39 % 1) && !isNaN(data39)) && isFinite(data39)) && data39 !== null) {
                                          validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                          return false;
                                        }
                                        if (errors === _errs89) {
                                          if (typeof data39 == "number" && isFinite(data39)) {
                                            if (data39 > 9007199254740991 || isNaN(data39)) {
                                              validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                              return false;
                                            } else {
                                              if (data39 < -9007199254740991 || isNaN(data39)) {
                                                validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0 + "/queueRank", schemaPath: "#/properties/appointments/items/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
                                                return false;
                                              }
                                            }
                                          }
                                        }
                                        var valid2 = _errs89 === errors;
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
                        validate10.errors = [{ instancePath: instancePath + "/appointments/" + i0, schemaPath: "#/properties/appointments/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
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
                validate10.errors = [{ instancePath: instancePath + "/appointments", schemaPath: "#/properties/appointments/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                return false;
              }
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.officeAppointments !== void 0) {
              let data40 = data.officeAppointments;
              const _errs92 = errors;
              if (errors === _errs92) {
                if (Array.isArray(data40)) {
                  if (data40.length > 50) {
                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments", schemaPath: "#/properties/officeAppointments/maxItems", keyword: "maxItems", params: { limit: 50 }, message: "must NOT have more than 50 items" }];
                    return false;
                  } else {
                    var valid10 = true;
                    const len2 = data40.length;
                    for (let i3 = 0; i3 < len2; i3++) {
                      let data41 = data40[i3];
                      const _errs94 = errors;
                      if (errors === _errs94) {
                        if (data41 && typeof data41 == "object" && !Array.isArray(data41)) {
                          let missing7;
                          if (data41.id === void 0 && (missing7 = "id") || data41.clinicId === void 0 && (missing7 = "clinicId") || data41.slotId === void 0 && (missing7 = "slotId") || data41.source === void 0 && (missing7 = "source") || data41.contact === void 0 && (missing7 = "contact") || data41.practitioner === void 0 && (missing7 = "practitioner") || data41.startsAt === void 0 && (missing7 = "startsAt") || data41.endsAt === void 0 && (missing7 = "endsAt") || data41.timezone === void 0 && (missing7 = "timezone") || data41.status === void 0 && (missing7 = "status") || data41.bookingConfirmedAt === void 0 && (missing7 = "bookingConfirmedAt") || data41.checkedInAt === void 0 && (missing7 = "checkedInAt") || data41.canManageConsultation === void 0 && (missing7 = "canManageConsultation")) {
                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3, schemaPath: "#/properties/officeAppointments/items/required", keyword: "required", params: { missingProperty: missing7 }, message: "must have required property '" + missing7 + "'" }];
                            return false;
                          } else {
                            const _errs96 = errors;
                            for (const key7 in data41) {
                              if (!func2.call(schema11.properties.officeAppointments.items.properties, key7)) {
                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3, schemaPath: "#/properties/officeAppointments/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key7 }, message: "must NOT have additional properties" }];
                                return false;
                                break;
                              }
                            }
                            if (_errs96 === errors) {
                              if (data41.id !== void 0) {
                                let data42 = data41.id;
                                const _errs97 = errors;
                                if (errors === _errs97) {
                                  if (typeof data42 === "string") {
                                    if (!pattern0.test(data42)) {
                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/id", schemaPath: "#/properties/officeAppointments/items/properties/id/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                      return false;
                                    }
                                  } else {
                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/id", schemaPath: "#/properties/officeAppointments/items/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                  }
                                }
                                var valid11 = _errs97 === errors;
                              } else {
                                var valid11 = true;
                              }
                              if (valid11) {
                                if (data41.clinicId !== void 0) {
                                  let data43 = data41.clinicId;
                                  const _errs99 = errors;
                                  if (!(typeof data43 == "number" && (!(data43 % 1) && !isNaN(data43)) && isFinite(data43))) {
                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                    return false;
                                  }
                                  if (errors === _errs99) {
                                    if (typeof data43 == "number" && isFinite(data43)) {
                                      if (data43 > 9007199254740991 || isNaN(data43)) {
                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                        return false;
                                      } else {
                                        if (data43 < 1 || isNaN(data43)) {
                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/clinicId", schemaPath: "#/properties/officeAppointments/items/properties/clinicId/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                          return false;
                                        }
                                      }
                                    }
                                  }
                                  var valid11 = _errs99 === errors;
                                } else {
                                  var valid11 = true;
                                }
                                if (valid11) {
                                  if (data41.slotId !== void 0) {
                                    let data44 = data41.slotId;
                                    const _errs101 = errors;
                                    if (errors === _errs101) {
                                      if (typeof data44 === "string") {
                                        if (!pattern0.test(data44)) {
                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/slotId", schemaPath: "#/properties/officeAppointments/items/properties/slotId/pattern", keyword: "pattern", params: { pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$" }, message: 'must match pattern "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"' }];
                                          return false;
                                        }
                                      } else {
                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/slotId", schemaPath: "#/properties/officeAppointments/items/properties/slotId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                    }
                                    var valid11 = _errs101 === errors;
                                  } else {
                                    var valid11 = true;
                                  }
                                  if (valid11) {
                                    if (data41.source !== void 0) {
                                      let data45 = data41.source;
                                      const _errs103 = errors;
                                      if (typeof data45 !== "string") {
                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/source", schemaPath: "#/properties/officeAppointments/items/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                      }
                                      if (!(data45 === "office" || data45 === "walk_in")) {
                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/source", schemaPath: "#/properties/officeAppointments/items/properties/source/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.source.enum }, message: "must be equal to one of the allowed values" }];
                                        return false;
                                      }
                                      var valid11 = _errs103 === errors;
                                    } else {
                                      var valid11 = true;
                                    }
                                    if (valid11) {
                                      if (data41.contact !== void 0) {
                                        let data46 = data41.contact;
                                        const _errs105 = errors;
                                        if (errors === _errs105) {
                                          if (data46 && typeof data46 == "object" && !Array.isArray(data46)) {
                                            let missing8;
                                            if (data46.name === void 0 && (missing8 = "name") || data46.phone === void 0 && (missing8 = "phone")) {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/required", keyword: "required", params: { missingProperty: missing8 }, message: "must have required property '" + missing8 + "'" }];
                                              return false;
                                            } else {
                                              const _errs107 = errors;
                                              for (const key8 in data46) {
                                                if (!(key8 === "name" || key8 === "phone")) {
                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key8 }, message: "must NOT have additional properties" }];
                                                  return false;
                                                  break;
                                                }
                                              }
                                              if (_errs107 === errors) {
                                                if (data46.name !== void 0) {
                                                  let data47 = data46.name;
                                                  const _errs108 = errors;
                                                  if (errors === _errs108) {
                                                    if (typeof data47 === "string") {
                                                      if (func4(data47) > 100) {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                        return false;
                                                      } else {
                                                        if (func4(data47) < 1) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                          return false;
                                                        } else {
                                                          if (!pattern10.test(data47)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/pattern", keyword: "pattern", params: { pattern: "\\S" }, message: 'must match pattern "\\S"' }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    } else {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/name", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                      return false;
                                                    }
                                                  }
                                                  var valid12 = _errs108 === errors;
                                                } else {
                                                  var valid12 = true;
                                                }
                                                if (valid12) {
                                                  if (data46.phone !== void 0) {
                                                    let data48 = data46.phone;
                                                    const _errs110 = errors;
                                                    if (errors === _errs110) {
                                                      if (typeof data48 === "string") {
                                                        if (func4(data48) > 16) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/maxLength", keyword: "maxLength", params: { limit: 16 }, message: "must NOT have more than 16 characters" }];
                                                          return false;
                                                        } else {
                                                          if (func4(data48) < 8) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/minLength", keyword: "minLength", params: { limit: 8 }, message: "must NOT have fewer than 8 characters" }];
                                                            return false;
                                                          } else {
                                                            if (!pattern11.test(data48)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/pattern", keyword: "pattern", params: { pattern: "^\\+[1-9][0-9]{6,14}$" }, message: 'must match pattern "^\\+[1-9][0-9]{6,14}$"' }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact/phone", schemaPath: "#/properties/officeAppointments/items/properties/contact/properties/phone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid12 = _errs110 === errors;
                                                  } else {
                                                    var valid12 = true;
                                                  }
                                                }
                                              }
                                            }
                                          } else {
                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/contact", schemaPath: "#/properties/officeAppointments/items/properties/contact/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                          }
                                        }
                                        var valid11 = _errs105 === errors;
                                      } else {
                                        var valid11 = true;
                                      }
                                      if (valid11) {
                                        if (data41.practitioner !== void 0) {
                                          let data49 = data41.practitioner;
                                          const _errs112 = errors;
                                          if (errors === _errs112) {
                                            if (data49 && typeof data49 == "object" && !Array.isArray(data49)) {
                                              let missing9;
                                              if (data49.publicName === void 0 && (missing9 = "publicName") || data49.publicNameAr === void 0 && (missing9 = "publicNameAr")) {
                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/required", keyword: "required", params: { missingProperty: missing9 }, message: "must have required property '" + missing9 + "'" }];
                                                return false;
                                              } else {
                                                const _errs114 = errors;
                                                for (const key9 in data49) {
                                                  if (!(key9 === "publicName" || key9 === "publicNameAr")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key9 }, message: "must NOT have additional properties" }];
                                                    return false;
                                                    break;
                                                  }
                                                }
                                                if (_errs114 === errors) {
                                                  if (data49.publicName !== void 0) {
                                                    let data50 = data49.publicName;
                                                    const _errs115 = errors;
                                                    if (errors === _errs115) {
                                                      if (typeof data50 === "string") {
                                                        if (func4(data50) > 100) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                          return false;
                                                        } else {
                                                          if (func4(data50) < 2) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                            return false;
                                                          }
                                                        }
                                                      } else {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicName", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                      }
                                                    }
                                                    var valid13 = _errs115 === errors;
                                                  } else {
                                                    var valid13 = true;
                                                  }
                                                  if (valid13) {
                                                    if (data49.publicNameAr !== void 0) {
                                                      let data51 = data49.publicNameAr;
                                                      const _errs117 = errors;
                                                      if (errors === _errs117) {
                                                        if (typeof data51 === "string") {
                                                          if (func4(data51) > 100) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicNameAr", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicNameAr/maxLength", keyword: "maxLength", params: { limit: 100 }, message: "must NOT have more than 100 characters" }];
                                                            return false;
                                                          }
                                                        } else {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner/publicNameAr", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/properties/publicNameAr/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                          return false;
                                                        }
                                                      }
                                                      var valid13 = _errs117 === errors;
                                                    } else {
                                                      var valid13 = true;
                                                    }
                                                  }
                                                }
                                              }
                                            } else {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/practitioner", schemaPath: "#/properties/officeAppointments/items/properties/practitioner/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                              return false;
                                            }
                                          }
                                          var valid11 = _errs112 === errors;
                                        } else {
                                          var valid11 = true;
                                        }
                                        if (valid11) {
                                          if (data41.startsAt !== void 0) {
                                            let data52 = data41.startsAt;
                                            const _errs119 = errors;
                                            if (!(typeof data52 == "number" && (!(data52 % 1) && !isNaN(data52)) && isFinite(data52))) {
                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                              return false;
                                            }
                                            if (errors === _errs119) {
                                              if (typeof data52 == "number" && isFinite(data52)) {
                                                if (data52 > 9007199254740991 || isNaN(data52)) {
                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                  return false;
                                                } else {
                                                  if (data52 < 1 || isNaN(data52)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/startsAt", schemaPath: "#/properties/officeAppointments/items/properties/startsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                    return false;
                                                  }
                                                }
                                              }
                                            }
                                            var valid11 = _errs119 === errors;
                                          } else {
                                            var valid11 = true;
                                          }
                                          if (valid11) {
                                            if (data41.endsAt !== void 0) {
                                              let data53 = data41.endsAt;
                                              const _errs121 = errors;
                                              if (!(typeof data53 == "number" && (!(data53 % 1) && !isNaN(data53)) && isFinite(data53))) {
                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                return false;
                                              }
                                              if (errors === _errs121) {
                                                if (typeof data53 == "number" && isFinite(data53)) {
                                                  if (data53 > 9007199254740991 || isNaN(data53)) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                    return false;
                                                  } else {
                                                    if (data53 < 1 || isNaN(data53)) {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/endsAt", schemaPath: "#/properties/officeAppointments/items/properties/endsAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                      return false;
                                                    }
                                                  }
                                                }
                                              }
                                              var valid11 = _errs121 === errors;
                                            } else {
                                              var valid11 = true;
                                            }
                                            if (valid11) {
                                              if (data41.timezone !== void 0) {
                                                let data54 = data41.timezone;
                                                const _errs123 = errors;
                                                if (errors === _errs123) {
                                                  if (typeof data54 === "string") {
                                                    if (func4(data54) > 64) {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/timezone", schemaPath: "#/properties/officeAppointments/items/properties/timezone/maxLength", keyword: "maxLength", params: { limit: 64 }, message: "must NOT have more than 64 characters" }];
                                                      return false;
                                                    }
                                                  } else {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/timezone", schemaPath: "#/properties/officeAppointments/items/properties/timezone/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                }
                                                var valid11 = _errs123 === errors;
                                              } else {
                                                var valid11 = true;
                                              }
                                              if (valid11) {
                                                if (data41.status !== void 0) {
                                                  let data55 = data41.status;
                                                  const _errs125 = errors;
                                                  if (typeof data55 !== "string") {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/status", schemaPath: "#/properties/officeAppointments/items/properties/status/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                  }
                                                  if (!(data55 === "scheduled" || data55 === "checked_in" || data55 === "in_consultation" || data55 === "completed" || data55 === "cancelled" || data55 === "no_show")) {
                                                    validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/status", schemaPath: "#/properties/officeAppointments/items/properties/status/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.status.enum }, message: "must be equal to one of the allowed values" }];
                                                    return false;
                                                  }
                                                  var valid11 = _errs125 === errors;
                                                } else {
                                                  var valid11 = true;
                                                }
                                                if (valid11) {
                                                  if (data41.bookingConfirmedAt !== void 0) {
                                                    let data56 = data41.bookingConfirmedAt;
                                                    const _errs127 = errors;
                                                    if (!(typeof data56 == "number" && (!(data56 % 1) && !isNaN(data56)) && isFinite(data56)) && data56 !== null) {
                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                      return false;
                                                    }
                                                    if (errors === _errs127) {
                                                      if (typeof data56 == "number" && isFinite(data56)) {
                                                        if (data56 > 9007199254740991 || isNaN(data56)) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                          return false;
                                                        } else {
                                                          if (data56 < 1 || isNaN(data56)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/bookingConfirmedAt", schemaPath: "#/properties/officeAppointments/items/properties/bookingConfirmedAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                            return false;
                                                          }
                                                        }
                                                      }
                                                    }
                                                    var valid11 = _errs127 === errors;
                                                  } else {
                                                    var valid11 = true;
                                                  }
                                                  if (valid11) {
                                                    if (data41.checkedInAt !== void 0) {
                                                      let data57 = data41.checkedInAt;
                                                      const _errs130 = errors;
                                                      if (!(typeof data57 == "number" && (!(data57 % 1) && !isNaN(data57)) && isFinite(data57)) && data57 !== null) {
                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                        return false;
                                                      }
                                                      if (errors === _errs130) {
                                                        if (typeof data57 == "number" && isFinite(data57)) {
                                                          if (data57 > 9007199254740991 || isNaN(data57)) {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                            return false;
                                                          } else {
                                                            if (data57 < 1 || isNaN(data57)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/checkedInAt", schemaPath: "#/properties/officeAppointments/items/properties/checkedInAt/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                              return false;
                                                            }
                                                          }
                                                        }
                                                      }
                                                      var valid11 = _errs130 === errors;
                                                    } else {
                                                      var valid11 = true;
                                                    }
                                                    if (valid11) {
                                                      if (data41.queueRank !== void 0) {
                                                        let data58 = data41.queueRank;
                                                        const _errs133 = errors;
                                                        if (!(typeof data58 == "number" && (!(data58 % 1) && !isNaN(data58)) && isFinite(data58)) && data58 !== null) {
                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                          return false;
                                                        }
                                                        if (errors === _errs133) {
                                                          if (typeof data58 == "number" && isFinite(data58)) {
                                                            if (data58 > 9007199254740991 || isNaN(data58)) {
                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                              return false;
                                                            } else {
                                                              if (data58 < -9007199254740991 || isNaN(data58)) {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/queueRank", schemaPath: "#/properties/officeAppointments/items/properties/queueRank/minimum", keyword: "minimum", params: { comparison: ">=", limit: -9007199254740991 }, message: "must be >= -9007199254740991" }];
                                                                return false;
                                                              }
                                                            }
                                                          }
                                                        }
                                                        var valid11 = _errs133 === errors;
                                                      } else {
                                                        var valid11 = true;
                                                      }
                                                      if (valid11) {
                                                        if (data41.canManageConsultation !== void 0) {
                                                          const _errs136 = errors;
                                                          if (typeof data41.canManageConsultation !== "boolean") {
                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/canManageConsultation", schemaPath: "#/properties/officeAppointments/items/properties/canManageConsultation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                            return false;
                                                          }
                                                          var valid11 = _errs136 === errors;
                                                        } else {
                                                          var valid11 = true;
                                                        }
                                                        if (valid11) {
                                                          if (data41.cancellation !== void 0) {
                                                            let data60 = data41.cancellation;
                                                            const _errs138 = errors;
                                                            if (errors === _errs138) {
                                                              if (data60 && typeof data60 == "object" && !Array.isArray(data60)) {
                                                                let missing10;
                                                                if (data60.reason === void 0 && (missing10 = "reason") || data60.at === void 0 && (missing10 = "at") || data60.phoneFollowUpRequired === void 0 && (missing10 = "phoneFollowUpRequired")) {
                                                                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/required", keyword: "required", params: { missingProperty: missing10 }, message: "must have required property '" + missing10 + "'" }];
                                                                  return false;
                                                                } else {
                                                                  const _errs140 = errors;
                                                                  for (const key10 in data60) {
                                                                    if (!(key10 === "reason" || key10 === "at" || key10 === "phoneFollowUpRequired")) {
                                                                      validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key10 }, message: "must NOT have additional properties" }];
                                                                      return false;
                                                                      break;
                                                                    }
                                                                  }
                                                                  if (_errs140 === errors) {
                                                                    if (data60.reason !== void 0) {
                                                                      let data61 = data60.reason;
                                                                      const _errs141 = errors;
                                                                      if (typeof data61 !== "string") {
                                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/reason", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                        return false;
                                                                      }
                                                                      if (!(data61 === "clinic_rejected" || data61 === "slot_reassigned")) {
                                                                        validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/reason", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/reason/enum", keyword: "enum", params: { allowedValues: schema11.properties.officeAppointments.items.properties.cancellation.properties.reason.enum }, message: "must be equal to one of the allowed values" }];
                                                                        return false;
                                                                      }
                                                                      var valid14 = _errs141 === errors;
                                                                    } else {
                                                                      var valid14 = true;
                                                                    }
                                                                    if (valid14) {
                                                                      if (data60.at !== void 0) {
                                                                        let data62 = data60.at;
                                                                        const _errs143 = errors;
                                                                        if (!(typeof data62 == "number" && (!(data62 % 1) && !isNaN(data62)) && isFinite(data62))) {
                                                                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                                                          return false;
                                                                        }
                                                                        if (errors === _errs143) {
                                                                          if (typeof data62 == "number" && isFinite(data62)) {
                                                                            if (data62 > 9007199254740991 || isNaN(data62)) {
                                                                              validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/maximum", keyword: "maximum", params: { comparison: "<=", limit: 9007199254740991 }, message: "must be <= 9007199254740991" }];
                                                                              return false;
                                                                            } else {
                                                                              if (data62 < 1 || isNaN(data62)) {
                                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/at", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/at/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" }];
                                                                                return false;
                                                                              }
                                                                            }
                                                                          }
                                                                        }
                                                                        var valid14 = _errs143 === errors;
                                                                      } else {
                                                                        var valid14 = true;
                                                                      }
                                                                      if (valid14) {
                                                                        if (data60.phoneFollowUpRequired !== void 0) {
                                                                          const _errs145 = errors;
                                                                          if (typeof data60.phoneFollowUpRequired !== "boolean") {
                                                                            validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation/phoneFollowUpRequired", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/properties/phoneFollowUpRequired/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                            return false;
                                                                          }
                                                                          var valid14 = _errs145 === errors;
                                                                        } else {
                                                                          var valid14 = true;
                                                                        }
                                                                      }
                                                                    }
                                                                  }
                                                                }
                                                              } else {
                                                                validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3 + "/cancellation", schemaPath: "#/properties/officeAppointments/items/properties/cancellation/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                return false;
                                                              }
                                                            }
                                                            var valid11 = _errs138 === errors;
                                                          } else {
                                                            var valid11 = true;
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
                                }
                              }
                            }
                          }
                        } else {
                          validate10.errors = [{ instancePath: instancePath + "/officeAppointments/" + i3, schemaPath: "#/properties/officeAppointments/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                          return false;
                        }
                      }
                      var valid10 = _errs94 === errors;
                      if (!valid10) {
                        break;
                      }
                    }
                  }
                } else {
                  validate10.errors = [{ instancePath: instancePath + "/officeAppointments", schemaPath: "#/properties/officeAppointments/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                  return false;
                }
              }
              var valid0 = _errs92 === errors;
            } else {
              var valid0 = true;
            }
            if (valid0) {
              if (data.truncated !== void 0) {
                const _errs147 = errors;
                if (typeof data.truncated !== "boolean") {
                  validate10.errors = [{ instancePath: instancePath + "/truncated", schemaPath: "#/properties/truncated/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                  return false;
                }
                var valid0 = _errs147 === errors;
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
  clinic_booking_lookup_default as default,
  validate
};
