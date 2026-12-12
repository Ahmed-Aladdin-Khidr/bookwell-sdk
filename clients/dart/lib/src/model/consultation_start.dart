//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'consultation_start.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ConsultationStart {
  /// Returns a new [ConsultationStart] instance.
  ConsultationStart({

    required  this.confirmStart,
  });

  @JsonKey(

    name: r'confirmStart',
    required: true,
    includeIfNull: false,
  )


  final bool confirmStart;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ConsultationStart &&
      other.confirmStart == confirmStart;

    @override
    int get hashCode =>
        confirmStart.hashCode;

  factory ConsultationStart.fromJson(Map<String, dynamic> json) => _$ConsultationStartFromJson(json);

  Map<String, dynamic> toJson() => _$ConsultationStartToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
