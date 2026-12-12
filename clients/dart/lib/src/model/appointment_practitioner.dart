//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'appointment_practitioner.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AppointmentPractitioner {
  /// Returns a new [AppointmentPractitioner] instance.
  AppointmentPractitioner({

    required  this.publicName,

    required  this.publicNameAr,
  });

  @JsonKey(

    name: r'publicName',
    required: true,
    includeIfNull: false,
  )


  final String publicName;



  @JsonKey(

    name: r'publicNameAr',
    required: true,
    includeIfNull: false,
  )


  final String publicNameAr;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AppointmentPractitioner &&
      other.publicName == publicName &&
      other.publicNameAr == publicNameAr;

    @override
    int get hashCode =>
        publicName.hashCode +
        publicNameAr.hashCode;

  factory AppointmentPractitioner.fromJson(Map<String, dynamic> json) => _$AppointmentPractitionerFromJson(json);

  Map<String, dynamic> toJson() => _$AppointmentPractitionerToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
