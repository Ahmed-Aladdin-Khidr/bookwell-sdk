//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'consultation_complete.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ConsultationComplete {
  /// Returns a new [ConsultationComplete] instance.
  ConsultationComplete({

    required  this.confirmComplete,
  });

  @JsonKey(

    name: r'confirmComplete',
    required: true,
    includeIfNull: false,
  )


  final bool confirmComplete;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ConsultationComplete &&
      other.confirmComplete == confirmComplete;

    @override
    int get hashCode =>
        confirmComplete.hashCode;

  factory ConsultationComplete.fromJson(Map<String, dynamic> json) => _$ConsultationCompleteFromJson(json);

  Map<String, dynamic> toJson() => _$ConsultationCompleteToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
