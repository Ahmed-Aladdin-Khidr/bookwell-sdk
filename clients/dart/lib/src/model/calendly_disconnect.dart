//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'calendly_disconnect.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class CalendlyDisconnect {
  /// Returns a new [CalendlyDisconnect] instance.
  CalendlyDisconnect({

    required  this.confirmDisconnect,

    required  this.expectedVersion,

    required  this.requestId,
  });

  @JsonKey(

    name: r'confirmDisconnect',
    required: true,
    includeIfNull: false,
  )


  final bool confirmDisconnect;



          // minimum: 0
          // maximum: 9007199254740991
  @JsonKey(

    name: r'expectedVersion',
    required: true,
    includeIfNull: false,
  )


  final int expectedVersion;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is CalendlyDisconnect &&
      other.confirmDisconnect == confirmDisconnect &&
      other.expectedVersion == expectedVersion &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        confirmDisconnect.hashCode +
        expectedVersion.hashCode +
        requestId.hashCode;

  factory CalendlyDisconnect.fromJson(Map<String, dynamic> json) => _$CalendlyDisconnectFromJson(json);

  Map<String, dynamic> toJson() => _$CalendlyDisconnectToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
