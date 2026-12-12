//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/user.dart';
import 'package:bookwell_sdk/src/model/clinic_membership.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'account.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class Account {
  /// Returns a new [Account] instance.
  Account({

    required  this.user,

    required  this.clinics,
  });

  @JsonKey(

    name: r'user',
    required: true,
    includeIfNull: false,
  )


  final User user;



  @JsonKey(

    name: r'clinics',
    required: true,
    includeIfNull: false,
  )


  final List<ClinicMembership> clinics;





    @override
    bool operator ==(Object other) => identical(this, other) || other is Account &&
      other.user == user &&
      other.clinics == clinics;

    @override
    int get hashCode =>
        user.hashCode +
        clinics.hashCode;

  factory Account.fromJson(Map<String, dynamic> json) => _$AccountFromJson(json);

  Map<String, dynamic> toJson() => _$AccountToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
