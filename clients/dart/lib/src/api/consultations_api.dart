// ignore_for_file: unused_import
//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//
import 'dart:async';

import 'dart:convert';
import 'package:bookwell_sdk/src/deserialize.dart';
import 'package:dio/dio.dart';

import 'package:bookwell_sdk/src/model/api_error.dart';
import 'package:bookwell_sdk/src/model/consultation_complete.dart';
import 'package:bookwell_sdk/src/model/consultation_start.dart';
import 'package:bookwell_sdk/src/model/staff_appointment.dart';

class ConsultationsApi {

  final Dio _dio;

  const ConsultationsApi(this._dio);

  /// completeClinicConsultation
  /// Complete only an already started physical consultation; an overnight consultation can still be completed. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.
  ///
  /// Parameters:
  /// * [clinicId]
  /// * [appointmentId]
  /// * [consultationComplete]
  /// * [cancelToken] - A [CancelToken] that can be used to cancel the operation
  /// * [headers] - Can be used to add additional headers to the request
  /// * [extras] - Can be used to add flags to the request
  /// * [validateStatus] - A [ValidateStatus] callback that can be used to determine request success based on the HTTP status of the response
  /// * [onSendProgress] - A [ProgressCallback] that can be used to get the send progress
  /// * [onReceiveProgress] - A [ProgressCallback] that can be used to get the receive progress
  ///
  /// Returns a [Future] containing a [Response] with a [StaffAppointment] as data
  /// Throws [DioException] if API call or serialization fails
  Future<Response<StaffAppointment>> completeClinicConsultation({
    required int clinicId,
    required String appointmentId,
    required ConsultationComplete consultationComplete,
    CancelToken? cancelToken,
    Map<String, dynamic>? headers,
    Map<String, dynamic>? extra,
    ValidateStatus? validateStatus,
    ProgressCallback? onSendProgress,
    ProgressCallback? onReceiveProgress,
  }) async {
    final _path = r'/clinics/{clinicId}/appointments/{appointmentId}/consultation/complete'.replaceAll('{' r'clinicId' '}', Uri.encodeComponent(clinicId.toString()),).replaceAll('{' r'appointmentId' '}', Uri.encodeComponent(appointmentId.toString()),);
    final _options = Options(
      method: r'POST',
      headers: <String, dynamic>{
        ...?headers,
      },
      extra: <String, dynamic>{
        'secure': <Map<String, String>>[
          {
            'type': 'http',
            'scheme': 'bearer',
            'name': 'FirebaseBearer',
          },
        ],
        ...?extra,
      },
      contentType: 'application/json',
      validateStatus: validateStatus,
    );

    dynamic _bodyData;

    try {
      _bodyData = jsonEncode(consultationComplete);

    } catch(error, stackTrace) {
      throw DioException(
         requestOptions: _options.compose(
          _dio.options,
          _path,
        ),
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    final _response = await _dio.request<Object>(
      _path,
      data: _bodyData,
      options: _options,
      cancelToken: cancelToken,
      onSendProgress: onSendProgress,
      onReceiveProgress: onReceiveProgress,
    );

    StaffAppointment? _responseData;

    try {
final rawData = _response.data;
_responseData = rawData == null ? null : deserialize<StaffAppointment, StaffAppointment>(rawData, 'StaffAppointment', growable: true);

    } catch (error, stackTrace) {
      throw DioException(
        requestOptions: _response.requestOptions,
        response: _response,
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    return Response<StaffAppointment>(
      data: _responseData,
      headers: _response.headers,
      isRedirect: _response.isRedirect,
      requestOptions: _response.requestOptions,
      redirects: _response.redirects,
      statusCode: _response.statusCode,
      statusMessage: _response.statusMessage,
      extra: _response.extra,
    );
  }

  /// startClinicConsultation
  /// Start only a physically checked-in appointment on its clinic-local day. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.
  ///
  /// Parameters:
  /// * [clinicId]
  /// * [appointmentId]
  /// * [consultationStart]
  /// * [cancelToken] - A [CancelToken] that can be used to cancel the operation
  /// * [headers] - Can be used to add additional headers to the request
  /// * [extras] - Can be used to add flags to the request
  /// * [validateStatus] - A [ValidateStatus] callback that can be used to determine request success based on the HTTP status of the response
  /// * [onSendProgress] - A [ProgressCallback] that can be used to get the send progress
  /// * [onReceiveProgress] - A [ProgressCallback] that can be used to get the receive progress
  ///
  /// Returns a [Future] containing a [Response] with a [StaffAppointment] as data
  /// Throws [DioException] if API call or serialization fails
  Future<Response<StaffAppointment>> startClinicConsultation({
    required int clinicId,
    required String appointmentId,
    required ConsultationStart consultationStart,
    CancelToken? cancelToken,
    Map<String, dynamic>? headers,
    Map<String, dynamic>? extra,
    ValidateStatus? validateStatus,
    ProgressCallback? onSendProgress,
    ProgressCallback? onReceiveProgress,
  }) async {
    final _path = r'/clinics/{clinicId}/appointments/{appointmentId}/consultation/start'.replaceAll('{' r'clinicId' '}', Uri.encodeComponent(clinicId.toString()),).replaceAll('{' r'appointmentId' '}', Uri.encodeComponent(appointmentId.toString()),);
    final _options = Options(
      method: r'POST',
      headers: <String, dynamic>{
        ...?headers,
      },
      extra: <String, dynamic>{
        'secure': <Map<String, String>>[
          {
            'type': 'http',
            'scheme': 'bearer',
            'name': 'FirebaseBearer',
          },
        ],
        ...?extra,
      },
      contentType: 'application/json',
      validateStatus: validateStatus,
    );

    dynamic _bodyData;

    try {
      _bodyData = jsonEncode(consultationStart);

    } catch(error, stackTrace) {
      throw DioException(
         requestOptions: _options.compose(
          _dio.options,
          _path,
        ),
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    final _response = await _dio.request<Object>(
      _path,
      data: _bodyData,
      options: _options,
      cancelToken: cancelToken,
      onSendProgress: onSendProgress,
      onReceiveProgress: onReceiveProgress,
    );

    StaffAppointment? _responseData;

    try {
final rawData = _response.data;
_responseData = rawData == null ? null : deserialize<StaffAppointment, StaffAppointment>(rawData, 'StaffAppointment', growable: true);

    } catch (error, stackTrace) {
      throw DioException(
        requestOptions: _response.requestOptions,
        response: _response,
        type: DioExceptionType.unknown,
        error: error,
        stackTrace: stackTrace,
      );
    }

    return Response<StaffAppointment>(
      data: _responseData,
      headers: _response.headers,
      isRedirect: _response.isRedirect,
      requestOptions: _response.requestOptions,
      redirects: _response.redirects,
      statusCode: _response.statusCode,
      statusMessage: _response.statusMessage,
      extra: _response.extra,
    );
  }

}
