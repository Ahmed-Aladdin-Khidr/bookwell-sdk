import fs from 'node:fs';
import {buildSync} from 'esbuild';
import SwaggerParser from '@apidevtools/swagger-parser';
import Ajv from 'ajv';
import standaloneCode from 'ajv/dist/standalone/index.js';
const contract=await SwaggerParser.dereference('spec/openapi.yaml');
fs.mkdirSync('schemas',{recursive:true});fs.mkdirSync('validators',{recursive:true});
for(const [name,type] of [["clinic-patient-contact","ClinicPatientContact"],["booking-confirmation","BookingConfirmation"],["clinic-booking-rejection","ClinicBookingRejection"],["clinic-slot-replacement","ClinicSlotReplacement"],["office-appointment-create","OfficeAppointmentCreate"],["clinic-cancellation","ClinicCancellation"],["office-appointment","OfficeAppointment"],["office-appointment-page","OfficeAppointmentPage"],["booking-phone-lookup","BookingPhoneLookup"],["clinic-booking-lookup","ClinicBookingLookup"],["clinic-queue-settings","ClinicQueueSettings"],["clinic-queue-update","ClinicQueueUpdate"],["clinic-queue-move-next","ClinicQueueMoveNext"],["ai-plan","AiPlan"],["ai-bridge-request","AiBridgeRequest"],["ai-provider-disclosure","AiProviderDisclosure"],["push-configuration", "PushConfiguration"],["web-push-registration", "WebPushRegistration"],["android-push-registration", "AndroidPushRegistration"],["push-disable", "PushDisable"],["push-installation", "PushInstallation"],["push-test", "PushTest"],["push-test-receipt", "PushTestReceipt"],["calendly-connect-start","CalendlyConnectStart"],["calendly-connect-complete","CalendlyConnectComplete"],["calendly-disconnect","CalendlyDisconnect"],["calendly-authorization","CalendlyAuthorization"],["calendly-connection","CalendlyConnection"],["video-request", "VideoRequest"],["video-admission", "VideoAdmission"],["video-end", "VideoEnd"],["video-session", "VideoSession"],["video-signal-create", "VideoSignalCreate"],["video-signal-receipt", "VideoSignalReceipt"],["video-signal-page", "VideoSignalPage"],['notification-read','NotificationRead'],['inbox-notification','InboxNotification'],['notification-page','NotificationPage'],['staff-clinic-queue','StaffClinicQueue'],['clinic-queue','ClinicQueue'],['my-appointment-queue','MyAppointmentQueue'],['consultation-start','ConsultationStart'],['consultation-complete','ConsultationComplete'],['platform-access','PlatformAccess'],['platform-overview','PlatformOverview'],['platform-clinic','PlatformClinic'],['platform-clinic-page','PlatformClinicPage'],['platform-moderation-update','PlatformModerationUpdate'],['platform-audit-page','PlatformAuditPage'],['usage-batch','UsageBatch'],['profile-update','ProfileUpdate'],['clinic-create','ClinicCreate'],['invitation-create','InvitationCreate'],['invitation-accept','InvitationAccept'],['directory-update','DirectoryUpdate'],['directory-page','DirectoryPage'],['public-clinic','PublicClinic'],['slot-create','SlotCreate'],['public-slot-page','PublicSlotPage'],['managed-slot-page','ManagedSlotPage'],['managed-slot','ManagedSlot'],['appointment-create','AppointmentCreate'],['patient-appointment','PatientAppointment'],['patient-appointment-page','PatientAppointmentPage'],['arrival-request','ArrivalRequest'],['check-in-confirmation','CheckInConfirmation'],['staff-appointment','StaffAppointment'],['staff-appointment-page','StaffAppointmentPage']]){
 const schema=JSON.parse(JSON.stringify(contract.components.schemas[type]));
 // The public client envelope stays portable across Dart/TS generators. Tool
 // argument correlation is generated from the OpenAPI registry extension.
 if(schema['x-tool-arguments']){
  const registry=schema['x-tool-arguments'];delete schema['x-tool-arguments'];
  schema.allOf=[{oneOf:Object.entries(registry).map(([tool,args])=>({type:'object',required:['tool','arguments'],properties:{tool:{type:'string',enum:[tool]},arguments:contract.components.schemas[args]}}))}];
 }
 const ajv=new Ajv({code:{source:true,esm:true},strict:true,allErrors:false});
 // OpenAPI's example is a non-validating documentation annotation.
 ajv.addKeyword({keyword:'example',valid:true});
 // OpenAPI int64 is descriptive; integer type plus explicit safe bounds validate JSON numbers.
 ajv.addFormat('int64', true);
 const validate=ajv.compile(schema);
 fs.writeFileSync(`schemas/${name}.json`,JSON.stringify(schema,null,2)+'\n');
 fs.writeFileSync(`validators/${name}.d.mts`, `// Generated from spec/openapi.yaml. Do not edit.\nimport type { ${type} } from '../clients/typescript/types/index.js';\ndeclare const validate: (value: unknown) => value is ${type};\nexport default validate;\n`);
 // Keep dependency paths relative to this checkout even when node_modules is
 // shared through a local symlink. CI installs it directly in the checkout.
 const bundled=buildSync({stdin:{contents:standaloneCode(ajv,validate),resolveDir:process.cwd(),sourcefile:name+'.mjs'},preserveSymlinks:true,bundle:true,format:'esm',platform:'neutral',write:false}).outputFiles[0].text;
 fs.writeFileSync(`validators/${name}.mjs`,'// Generated from spec/openapi.yaml. Do not edit.\n'+bundled);
}
