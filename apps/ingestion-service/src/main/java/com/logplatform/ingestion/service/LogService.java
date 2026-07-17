package com.logplatform.ingestion.service;

import com.logplatform.common.dto.LogRequest;

public interface LogService {

    void ingest(LogRequest request);

}
