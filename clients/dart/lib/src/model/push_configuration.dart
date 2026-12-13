//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'push_configuration.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class PushConfiguration {
  /// Returns a new [PushConfiguration] instance.
  PushConfiguration({

    required  this.webAvailable,

    required  this.androidAvailable,

    required  this.vapidPublicKey,
  });

  @JsonKey(

    name: r'webAvailable',
    required: true,
    includeIfNull: false,
  )


  final bool webAvailable;



  @JsonKey(

    name: r'androidAvailable',
    required: true,
    includeIfNull: false,
  )


  final bool androidAvailable;



  @JsonKey(

    name: r'vapidPublicKey',
    required: true,
    includeIfNull: true,
  )


  final String? vapidPublicKey;





    @override
    bool operator ==(Object other) => identical(this, other) || other is PushConfiguration &&
      other.webAvailable == webAvailable &&
      other.androidAvailable == androidAvailable &&
      other.vapidPublicKey == vapidPublicKey;

    @override
    int get hashCode =>
        webAvailable.hashCode +
        androidAvailable.hashCode +
        (vapidPublicKey == null ? 0 : vapidPublicKey.hashCode);

  factory PushConfiguration.fromJson(Map<String, dynamic> json) => _$PushConfigurationFromJson(json);

  Map<String, dynamic> toJson() => _$PushConfigurationToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}
