//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'clinic_queue_settings.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class ClinicQueueSettings {
  /// Returns a new [ClinicQueueSettings] instance.
  ClinicQueueSettings({

    required  this.policy,

    required  this.revision,

    required  this.canEdit,
  });

  @JsonKey(

    name: r'policy',
    required: true,
    includeIfNull: false,
  )


  final ClinicQueueSettingsPolicyEnum policy;



          // minimum: 0
          // maximum: 9007199254740990
  @JsonKey(

    name: r'revision',
    required: true,
    includeIfNull: false,
  )


  final int revision;



  @JsonKey(

    name: r'canEdit',
    required: true,
    includeIfNull: false,
  )


  final bool canEdit;





    @override
    bool operator ==(Object other) => identical(this, other) || other is ClinicQueueSettings &&
      other.policy == policy &&
      other.revision == revision &&
      other.canEdit == canEdit;

    @override
    int get hashCode =>
        policy.hashCode +
        revision.hashCode +
        canEdit.hashCode;

  factory ClinicQueueSettings.fromJson(Map<String, dynamic> json) => _$ClinicQueueSettingsFromJson(json);

  Map<String, dynamic> toJson() => _$ClinicQueueSettingsToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum ClinicQueueSettingsPolicyEnum {
@JsonValue(r'arrival')
arrival(r'arrival'),
@JsonValue(r'managed')
managed(r'managed');

const ClinicQueueSettingsPolicyEnum(this.value);

final String value;

@override
String toString() => value;
}
