import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';
void main(){
 final profile=<String,dynamic>{'name':'Synthetic clinic','nameAr':'عيادة تجريبية','specialty':'General medicine','specialtyAr':'طب عام','location':'Synthetic location','locationAr':'موقع تجريبي','description':'Public profile','descriptionAr':'ملف عام','publicPhone':'','publicEmail':''};
 test('public directory wire data preserves Arabic and nullable pagination',(){
 final wire=<String,dynamic>{'clinics':[{'clinicId':12,'slug':'clinic-11111111-1111-4111-8111-111111111111','name':'Synthetic clinic','nameAr':'عيادة تجريبية','specialty':'General medicine','specialtyAr':'طب عام','location':'Synthetic location','locationAr':'موقع تجريبي'}],'nextAfter':null};
 expect(DirectoryPage.fromJson(wire).toJson(),wire);
 expect(PublicClinic.fromJson({'clinicId':12,'slug':'clinic-11111111-1111-4111-8111-111111111111','timezone':'UTC','profile':profile}).profile.nameAr,'عيادة تجريبية');
 });
 test('withdrawal requires no new public details and publication consent remains a boolean',(){
 expect(DirectoryUpdate(published:false).toJson(),{'published':false});
 final update=DirectoryUpdate(published:true,profile:DirectoryProfile.fromJson(profile),confirmPublic:true).toJson();expect(update['confirmPublic'],isTrue);expect(update['profile'],profile);
 expect(DirectorySettings.fromJson({'published':false}).profile,isNull);
 });
}
