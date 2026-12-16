// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_plan.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiPlanCWProxy {
  AiPlan version(AiPlanVersionEnum version);

  AiPlan requestId(String requestId);

  AiPlan contextDigest(String contextDigest);

  AiPlan tool(AiPlanToolEnum tool);

  AiPlan arguments(AiToolArguments arguments);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiPlan(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiPlan(...).copyWith(id: 12, name: "My name")
  /// ```
  AiPlan call({
    AiPlanVersionEnum version,
    String requestId,
    String contextDigest,
    AiPlanToolEnum tool,
    AiToolArguments arguments,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiPlan.copyWith(...)` or call `instanceOfAiPlan.copyWith.fieldName(value)` for a single field.
class _$AiPlanCWProxyImpl implements _$AiPlanCWProxy {
  const _$AiPlanCWProxyImpl(this._value);

  final AiPlan _value;

  @override
  AiPlan version(AiPlanVersionEnum version) => call(version: version);

  @override
  AiPlan requestId(String requestId) => call(requestId: requestId);

  @override
  AiPlan contextDigest(String contextDigest) =>
      call(contextDigest: contextDigest);

  @override
  AiPlan tool(AiPlanToolEnum tool) => call(tool: tool);

  @override
  AiPlan arguments(AiToolArguments arguments) => call(arguments: arguments);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiPlan(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiPlan(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiPlan call({
    Object? version = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
    Object? contextDigest = const $CopyWithPlaceholder(),
    Object? tool = const $CopyWithPlaceholder(),
    Object? arguments = const $CopyWithPlaceholder(),
  }) {
    return AiPlan(
      version: version == const $CopyWithPlaceholder() || version == null
          ? _value.version
          // ignore: cast_nullable_to_non_nullable
          : version as AiPlanVersionEnum,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
      contextDigest:
          contextDigest == const $CopyWithPlaceholder() || contextDigest == null
          ? _value.contextDigest
          // ignore: cast_nullable_to_non_nullable
          : contextDigest as String,
      tool: tool == const $CopyWithPlaceholder() || tool == null
          ? _value.tool
          // ignore: cast_nullable_to_non_nullable
          : tool as AiPlanToolEnum,
      arguments: arguments == const $CopyWithPlaceholder() || arguments == null
          ? _value.arguments
          // ignore: cast_nullable_to_non_nullable
          : arguments as AiToolArguments,
    );
  }
}

extension $AiPlanCopyWith on AiPlan {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiPlan.copyWith(...)` or `instanceOfAiPlan.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiPlanCWProxy get copyWith => _$AiPlanCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiPlan _$AiPlanFromJson(Map<String, dynamic> json) =>
    $checkedCreate('AiPlan', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'version',
          'requestId',
          'contextDigest',
          'tool',
          'arguments',
        ],
      );
      final val = AiPlan(
        version: $checkedConvert(
          'version',
          (v) => $enumDecode(_$AiPlanVersionEnumEnumMap, v),
        ),
        requestId: $checkedConvert('requestId', (v) => v as String),
        contextDigest: $checkedConvert('contextDigest', (v) => v as String),
        tool: $checkedConvert(
          'tool',
          (v) => $enumDecode(_$AiPlanToolEnumEnumMap, v),
        ),
        arguments: $checkedConvert(
          'arguments',
          (v) => AiToolArguments.fromJson(v as Map<String, dynamic>),
        ),
      );
      return val;
    });

Map<String, dynamic> _$AiPlanToJson(AiPlan instance) => <String, dynamic>{
  'version': _$AiPlanVersionEnumEnumMap[instance.version]!,
  'requestId': instance.requestId,
  'contextDigest': instance.contextDigest,
  'tool': _$AiPlanToolEnumEnumMap[instance.tool]!,
  'arguments': instance.arguments.toJson(),
};

const _$AiPlanVersionEnumEnumMap = {AiPlanVersionEnum.number1: 1};

const _$AiPlanToolEnumEnumMap = {
  AiPlanToolEnum.clarify: 'clarify',
  AiPlanToolEnum.findClinics: 'find_clinics',
  AiPlanToolEnum.findSlots: 'find_slots',
  AiPlanToolEnum.prepareBooking: 'prepare_booking',
  AiPlanToolEnum.readSchedule: 'read_schedule',
  AiPlanToolEnum.answerProductQuestion: 'answer_product_question',
};
