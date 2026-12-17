import 'package:bookwell_sdk/bookwell_sdk.dart';
import 'package:test/test.dart';
void main(){
 test('published extra clinic phones and appointment snapshots round-trip without replacing primary',(){
  final profile=<String,dynamic>{'name':'Synthetic clinic','nameAr':'عيادة تجريبية','specialty':'General','specialtyAr':'','location':'Synthetic city','locationAr':'','description':'','descriptionAr':'','publicPhone':'+12025550100','publicEmail':'','additionalPublicPhones':['+12025550101','+12025550102']};
  expect(DirectoryProfile.fromJson(profile).toJson(),profile);
  final snapshot=<String,dynamic>{'clinicId':7,'slug':'clinic-11111111-1111-4111-8111-111111111111','name':profile['name'],'nameAr':profile['nameAr'],'location':profile['location'],'locationAr':profile['locationAr'],'publicPhone':profile['publicPhone'],'publicEmail':'','timezone':'Africa/Cairo','additionalPublicPhones':profile['additionalPublicPhones']};
  expect(AppointmentClinic.fromJson(snapshot).toJson(),snapshot);
  final cleared=DirectoryProfile.fromJson({...profile,'additionalPublicPhones':<String>[]});expect(cleared.toJson()['additionalPublicPhones'],isEmpty);
 });
}
