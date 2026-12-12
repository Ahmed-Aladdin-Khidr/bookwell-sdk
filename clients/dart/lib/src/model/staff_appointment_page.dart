//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:bookwell_sdk/src/model/staff_appointment.dart';
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'staff_appointment_page.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class StaffAppointmentPage {
  /// Returns a new [StaffAppointmentPage] instance.
  StaffAppointmentPage({

    required  this.appointments,

    required  this.nextAfter,
  });

  @JsonKey(

    name: r'appointments',
    required: true,
    includeIfNull: false,
  )


  final List<StaffAppointment> appointments;



  @JsonKey(

    name: r'nextAfter',
    required: true,
    includeIfNull: true,
  )


  final String? nextAfter;





    @override
    bool operator ==(Object other) => identical(this, other) || other is StaffAppointmentPage &&
      other.appointments == appointments &&
      other.nextAfter == nextAfter;

    @override
    int get hashCode =>
        appointments.hashCode +
        (nextAfter == null ? 0 : nextAfter.hashCode);

  factory StaffAppointmentPage.fromJson(Map<String, dynamic> json) => _$StaffAppointmentPageFromJson(json);

  Map<String, dynamic> toJson() => _$StaffAppointmentPageToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
