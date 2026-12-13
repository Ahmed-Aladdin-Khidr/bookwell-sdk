//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'calendly_connect_complete.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class CalendlyConnectComplete {
  /// Returns a new [CalendlyConnectComplete] instance.
  CalendlyConnectComplete({

    required  this.confirmConnection,

    required  this.requestId,
  });

  @JsonKey(

    name: r'confirmConnection',
    required: true,
    includeIfNull: false,
  )


  final bool confirmConnection;



  @JsonKey(

    name: r'requestId',
    required: true,
    includeIfNull: false,
  )


  final String requestId;





    @override
    bool operator ==(Object other) => identical(this, other) || other is CalendlyConnectComplete &&
      other.confirmConnection == confirmConnection &&
      other.requestId == requestId;

    @override
    int get hashCode =>
        confirmConnection.hashCode +
        requestId.hashCode;

  factory CalendlyConnectComplete.fromJson(Map<String, dynamic> json) => _$CalendlyConnectCompleteFromJson(json);

  Map<String, dynamic> toJson() => _$CalendlyConnectCompleteToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
