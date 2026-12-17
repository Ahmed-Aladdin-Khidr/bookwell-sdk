//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'check_in_confirmation.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class CheckInConfirmation {
  /// Returns a new [CheckInConfirmation] instance.
  CheckInConfirmation({

    required  this.confirmPresent,

    required  this.patientPhone,

     this.patientName,
  });

      /// Receptionist or owner has verified physical patient presence.
  @JsonKey(

    name: r'confirmPresent',
    required: true,
    includeIfNull: false,
  )


  final bool confirmPresent;



      /// Private clinic contact, never AI context or analytics. No SMS ownership verification in early access.
  @JsonKey(

    name: r'patientPhone',
    required: true,
    includeIfNull: false,
  )


  final String patientPhone;



      /// Only needed for an older booking without a saved contact name.
  @JsonKey(

    name: r'patientName',
    required: false,
    includeIfNull: false,
  )


  final String? patientName;





    @override
    bool operator ==(Object other) => identical(this, other) || other is CheckInConfirmation &&
      other.confirmPresent == confirmPresent &&
      other.patientPhone == patientPhone &&
      other.patientName == patientName;

    @override
    int get hashCode =>
        confirmPresent.hashCode +
        patientPhone.hashCode +
        patientName.hashCode;

  factory CheckInConfirmation.fromJson(Map<String, dynamic> json) => _$CheckInConfirmationFromJson(json);

  Map<String, dynamic> toJson() => _$CheckInConfirmationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
