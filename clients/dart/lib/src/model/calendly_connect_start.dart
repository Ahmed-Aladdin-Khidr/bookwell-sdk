//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'calendly_connect_start.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class CalendlyConnectStart {
  /// Returns a new [CalendlyConnectStart] instance.
  CalendlyConnectStart({

    required  this.confirmConnect,

    required  this.requestId,
  });

  @JsonKey(

    name: r'confirmConnect',
    required: true,
    includeIfNull: false,
  )


  final bool confirmConnect;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is CalendlyConnectStart &&
      other.confirmConnect == confirmConnect &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        confirmConnect.hashCode +
        requestId.hashCode;

  factory CalendlyConnectStart.fromJson(Map<String, dynamic> json) => _$CalendlyConnectStartFromJson(json);

  Map<String, dynamic> toJson() => _$CalendlyConnectStartToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
