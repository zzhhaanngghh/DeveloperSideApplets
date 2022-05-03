export default {
	async getQuestionList(params) {
		console.log(params)
		let _push_form = {}
		// _push_form.partId = params.partId
		_push_form.estateId = params.estateId
		if (typeof params.rootPartId == undefined || params.rootPartId == '' || params.rootPartId == null) {

		} else {
			_push_form.rootPartId = params.rootPartId
		}
		_push_form.queryEndTime = params.queryEndTime
		_push_form.queryStartTime = params.queryStartTime
		_push_form.statusList = params.statusList
		_push_form.issuesType = params.issuesType

		const {
			data
		} = await uni.$http.get(uni.$http.baseURL + '/qualityIssue/getQualityList', _push_form)
		if (data.status !== 0) {
			uni.$showMsg(data.message)
			return []

		} else {
			if (data.body.length == 0) {
				// uni.$showMsg('暂无数据！')
				return []
			} else {
				return data.body
			}
		}
	},
	async getQuestionEchart(params) {
		console.log(params)
		let _push_form = {}
		_push_form.estateId = params.estateId
		_push_form.rootPartId = params.rootPartId
		_push_form.issuesType = params.issuesType
		const {
			data
		} = await uni.$http.get(uni.$http.baseURL + '/qualityIssue/getQualityChart', _push_form)
		if (data.status !== 0) {
			return uni.$showMsg(data.message)
		} else {
			return data.body
		}
	},
	async getQuestionDetailsById(id) {
		let _push_form = {}
		_push_form.qualityId = id
		const data = await uni.$H.post('/qualityIssue/getQualityIssueById', _push_form, {
			authCode: true
		})
		if (data.status !== 0) {
			return uni.$showMsg(data.message)
		} else {
			return data.body
		}
	},
	async getQuestionChild(para) {
		let _push_form = {}
		_push_form.parentId = para.parentId
		_push_form.type = para.type
		const data = await uni.$H.get('/faultCategory/getByParentId', _push_form, {
			authCode: true
		})
		if (data.status !== 0) {
			uni.$showMsg(data.message)
			return []
		} else {
			return data.body
		}
	},
}
