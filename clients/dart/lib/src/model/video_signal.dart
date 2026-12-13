//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'video_signal.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class VideoSignal {
  /// Returns a new [VideoSignal] instance.
  VideoSignal({

    required  this.id,

    required  this.clientId,

    required  this.epoch,

    required  this.kind,

    required  this.payload,
  });

          // minimum: 1
          // maximum: 9007199254740991
  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final int id;



  @JsonKey(

    name: r'clientId',
    required: true,
    includeIfNull: false,
  )


  final String clientId;



  @JsonKey(

    name: r'epoch',
    required: true,
    includeIfNull: false,
  )


  final String epoch;



  @JsonKey(

    name: r'kind',
    required: true,
    includeIfNull: false,
  )


  final VideoSignalKindEnum kind;



  @JsonKey(

    name: r'payload',
    required: true,
    includeIfNull: false,
  )


  final String payload;





    @override
    bool operator ==(Object other) => identical(this, other) || other is VideoSignal &&
      other.id == id &&
      other.clientId == clientId &&
      other.epoch == epoch &&
      other.kind == kind &&
      other.payload == payload;

    @override
    int get hashCode =>
        id.hashCode +
        clientId.hashCode +
        epoch.hashCode +
        kind.hashCode +
        payload.hashCode;

  factory VideoSignal.fromJson(Map<String, dynamic> json) => _$VideoSignalFromJson(json);

  Map<String, dynamic> toJson() => _$VideoSignalToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum VideoSignalKindEnum {
@JsonValue(r'offer')
offer(r'offer'),
@JsonValue(r'answer')
answer(r'answer'),
@JsonValue(r'ice')
ice(r'ice');

const VideoSignalKindEnum(this.value);

final String value;

@override
String toString() => value;
}
