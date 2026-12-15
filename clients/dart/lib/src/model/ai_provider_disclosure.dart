//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'ai_provider_disclosure.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class AiProviderDisclosure {
  /// Returns a new [AiProviderDisclosure] instance.
  AiProviderDisclosure({

    required  this.id,

    required  this.providerName,

    required  this.modelName,

    required  this.mode,

    required  this.dataSummary,

    required  this.retentionSummary,

    required  this.trainingSummary,

    required  this.processingSummary,

    required  this.policyUrls,

    required  this.checkedAt,
  });

  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final String id;



  @JsonKey(

    name: r'providerName',
    required: true,
    includeIfNull: false,
  )


  final String providerName;



  @JsonKey(

    name: r'modelName',
    required: true,
    includeIfNull: false,
  )


  final String modelName;



  @JsonKey(

    name: r'mode',
    required: true,
    includeIfNull: false,
  )


  final AiProviderDisclosureModeEnum mode;



  @JsonKey(

    name: r'dataSummary',
    required: true,
    includeIfNull: false,
  )


  final String dataSummary;



  @JsonKey(

    name: r'retentionSummary',
    required: true,
    includeIfNull: false,
  )


  final String retentionSummary;



  @JsonKey(

    name: r'trainingSummary',
    required: true,
    includeIfNull: false,
  )


  final String trainingSummary;



  @JsonKey(

    name: r'processingSummary',
    required: true,
    includeIfNull: false,
  )


  final String processingSummary;



  @JsonKey(

    name: r'policyUrls',
    required: true,
    includeIfNull: false,
  )


  final Set<String> policyUrls;



  @JsonKey(

    name: r'checkedAt',
    required: true,
    includeIfNull: false,
  )


  final String checkedAt;





    @override
    bool operator ==(Object other) => identical(this, other) || other is AiProviderDisclosure &&
      other.id == id &&
      other.providerName == providerName &&
      other.modelName == modelName &&
      other.mode == mode &&
      other.dataSummary == dataSummary &&
      other.retentionSummary == retentionSummary &&
      other.trainingSummary == trainingSummary &&
      other.processingSummary == processingSummary &&
      other.policyUrls == policyUrls &&
      other.checkedAt == checkedAt;

    @override
    int get hashCode =>
        id.hashCode +
        providerName.hashCode +
        modelName.hashCode +
        mode.hashCode +
        dataSummary.hashCode +
        retentionSummary.hashCode +
        trainingSummary.hashCode +
        processingSummary.hashCode +
        policyUrls.hashCode +
        checkedAt.hashCode;

  factory AiProviderDisclosure.fromJson(Map<String, dynamic> json) => _$AiProviderDisclosureFromJson(json);

  Map<String, dynamic> toJson() => _$AiProviderDisclosureToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum AiProviderDisclosureModeEnum {
@JsonValue(r'session_bridge')
sessionBridge(r'session_bridge'),
@JsonValue(r'hosted_api')
hostedApi(r'hosted_api'),
@JsonValue(r'self_hosted')
selfHosted(r'self_hosted');

const AiProviderDisclosureModeEnum(this.value);

final String value;

@override
String toString() => value;
}
