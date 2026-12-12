//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'arrival_request.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ArrivalRequest {
  /// Returns a new [ArrivalRequest] instance.
  ArrivalRequest({

    required  this.confirmPresent,
  });

      /// Patient explicitly says they are at the clinic; not staff confirmation.
  @JsonKey(

    name: r'confirmPresent',
    required: true,
    includeIfNull: false,
  )


  final bool confirmPresent;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ArrivalRequest &&
      other.confirmPresent == confirmPresent;

    @override
    int get hashCode =>
        confirmPresent.hashCode;

  factory ArrivalRequest.fromJson(Map<String, dynamic> json) => _$ArrivalRequestFromJson(json);

  Map<String, dynamic> toJson() => _$ArrivalRequestToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
