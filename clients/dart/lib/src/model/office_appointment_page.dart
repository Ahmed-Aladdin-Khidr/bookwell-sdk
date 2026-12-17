//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/office_appointment.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'office_appointment_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class OfficeAppointmentPage {
  /// Returns a new [OfficeAppointmentPage] instance.
  OfficeAppointmentPage({

    required  this.appointments,

    required  this.nextAfter,
  });

  @JsonKey(

    name: r'appointments',
    required: true,
    includeIfNull: false,
  )


  final List<OfficeAppointment> appointments;



  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final String? nextAfter;





    @override
    bool operator ==(Object other) => identical(this, other) || other is OfficeAppointmentPage &&
      other.appointments == appointments &&
      other.nextAfter == nextAfter;

    @override
    int get hashCode =>
        appointments.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode);

  factory OfficeAppointmentPage.fromJson(Map<String, dynamic> json) => _$OfficeAppointmentPageFromJson(json);

  Map<String, dynamic> toJson() => _$OfficeAppointmentPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
